
import express from 'express';

import { authenticate } from '../middleware/authenticate.js';

import { authorize } from '../middleware/authorize.js';

import { getProfile } from '../controllers/auth.controller.js';

const router = express.Router();

// Authenticated user
router.get(
    '/profile',
    authenticate,
    getProfile
);

// Admin only
router.get(
    '/admin',
    authenticate,
    authorize('ADMIN', 'SUPER_ADMIN'),
    (req, res) => {
        res.json({
            success: true,
            message: 'Welcome Admin'
        });
    }
);

export default router;
