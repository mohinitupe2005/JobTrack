import mongoose from 'mongoose';
import JobApplication, { STATUS_VALUES } from '../models/JobApplication.js';

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const createApplication = async (req, res) => {
  try {
    const { company, role, location, salary, jobUrl, status, appliedDate, notes } =
      req.body;

    const application = await JobApplication.create({
      userId: req.user._id,
      company,
      role,
      location,
      salary,
      jobUrl,
      status,
      appliedDate,
      notes,
    });

    return res.status(201).json({ application });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getApplications = async (req, res) => {
  try {
    const { search, status } = req.query;
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const skip = (page - 1) * limit;

    const filter = { userId: req.user._id };

    if (status && STATUS_VALUES.includes(status)) {
      filter.status = status;
    }

    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ company: regex }, { role: regex }];
    }

    const [applications, total] = await Promise.all([
      JobApplication.find(filter)
        .sort({ appliedDate: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit),
      JobApplication.countDocuments(filter),
    ]);

    return res.status(200).json({
      applications,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid application ID' });
    }

    const application = await JobApplication.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    return res.status(200).json({ application });
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid application ID' });
    }

    const allowedFields = [
      'company',
      'role',
      'location',
      'salary',
      'jobUrl',
      'status',
      'appliedDate',
      'notes',
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const application = await JobApplication.findOneAndUpdate(
      { _id: id, userId: req.user._id },
      updates,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    return res.status(200).json({ application });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Server error' });
  }
};

export const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid application ID' });
    }

    const application = await JobApplication.findOneAndDelete({
      _id: id,
      userId: req.user._id,
    });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    return res.status(200).json({ message: 'Application deleted' });
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getApplicationStats = async (req, res) => {
  try {
    const results = await JobApplication.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const byStatus = Object.fromEntries(STATUS_VALUES.map((s) => [s, 0]));
    let total = 0;

    for (const item of results) {
      byStatus[item._id] = item.count;
      total += item.count;
    }

    return res.status(200).json({ total, byStatus });
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
};
