import {Router} from 'express';
import { 
    getAllApplications,
    getApplicationsByStatus,
    getApplicationById,
    addApplication,
    editApplication,
    deleteApplication,
 } from '../controllers/applications.controllers.js';

// Router allows create subroutes in a router 
const router = Router();

// Get all applications (support filter/sort/application)
router.get('/', getAllApplications);

// Get all application counts by status
router.get('/stats', getApplicationsByStatus);

// Get al single application by id
router.get('/:id', getApplicationById);

// Add a new application
router.post('/', addApplication);

// Edit an existing application
router.put('/:id', editApplication);

// Delete application
router.delete('/:id', deleteApplication);

export default router;