import mongoose from 'mongoose';

const STATUS_VALUES = ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected'];

const jobApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: 150,
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: 150,
    },
    location: {
      type: String,
      trim: true,
      maxlength: 150,
    },
    salary: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    jobUrl: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    status: {
      type: String,
      enum: {
        values: STATUS_VALUES,
        message: 'Invalid status value',
      },
      default: 'Applied',
      required: true,
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
  },
  { timestamps: true }
);

jobApplicationSchema.index({ userId: 1, status: 1 });
jobApplicationSchema.index({ userId: 1, appliedDate: -1 });

const JobApplication = mongoose.model('JobApplication', jobApplicationSchema);

export { STATUS_VALUES };
export default JobApplication;
