import { Router } from 'express';
import { body } from 'express-validator';
import {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  getApplicationStats,
} from '../controllers/applicationController.js';
import { STATUS_VALUES } from '../models/JobApplication.js';
import protect from '../middleware/authMiddleware.js';
import validate from '../middleware/validate.js';

const router = Router();

router.use(protect);

router.get('/stats', getApplicationStats);

router.post(
  '/',
  [
    body('company').trim().notEmpty().withMessage('Company is required'),
    body('role').trim().notEmpty().withMessage('Role is required'),
    body('status')
      .optional()
      .isIn(STATUS_VALUES)
      .withMessage(`Status must be one of: ${STATUS_VALUES.join(', ')}`),
    body('appliedDate').optional().isISO8601().withMessage('Invalid applied date'),
  ],
  validate,
  createApplication
);

router.get('/', getApplications);
router.get('/:id', getApplicationById);

router.put(
  '/:id',
  [
    body('company').optional().trim().notEmpty().withMessage('Company cannot be empty'),
    body('role').optional().trim().notEmpty().withMessage('Role cannot be empty'),
    body('status')
      .optional()
      .isIn(STATUS_VALUES)
      .withMessage(`Status must be one of: ${STATUS_VALUES.join(', ')}`),
    body('appliedDate').optional().isISO8601().withMessage('Invalid applied date'),
  ],
  validate,
  updateApplication
);

router.delete('/:id', deleteApplication);

export default router;
