import type {Request, Response, NextFunction} from 'express';
import {
    findAll, 
    findById, 
    findByStatus, 
    type NewJobApplication,
    insertApplication,
    updateApplication,
    removeApplication
} from '../services/applications.service.js';

// CONTROLLERS EXPORTED 
export const getAllApplications = async(_req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await findAll();
        res.json({ success: true, data: data });
    } catch (error) {
        next(error);
    }
    
};

export const getApplicationById = async(_req: Request, res: Response, next: NextFunction) => {
    try {
        const id = _req.params?.id; 

        if (!id || Array.isArray(id)) {
            return res.status(400).json({ success: false, message: 'Application id is required'});
        }

        const record = await findById(id);
        if (!record) {
            return res.status(404).json({ success: false, message: 'Record not found'})
        }
        res.json({ success: true, data: record });

    } catch (error) {
        next(error);
    }
}

export const getApplicationsByStatus = async(_req: Request, res: Response, next: NextFunction) => { 
    try {
        const status = _req.query?.status;

        if (!status || Array.isArray(status) || typeof status !== 'string') {
            return res.status(400).json({ success: false, message: 'Status is required'});
        }

        const filteredApps = await findByStatus(status);
        if (filteredApps.length === 0) {
            throw new Error(`Not application found with the status ${status}`);
        }
        res.json({ success: true, data: filteredApps });
    } catch (error) {
        next(error);
    }
}

export const addApplication = async(_req:Request, res:Response, next:NextFunction) => {
    try {
        const { company, role, status } = _req.body;
        if (!company || !role || !status) {
            return res.status(400).json({ success: false, error: 'All data is required' });
        }

        const newApp: NewJobApplication = {
            company: company,
            role: role,
            status: status
        };

        const addApp = await insertApplication(newApp);        

        res.status(201).json({ success: true, data: addApp });

    } catch (error) {
        next(error);
    }
}

export const editApplication = async(_req:Request, res:Response, next:NextFunction) => {
    try {
        const id = _req.params?.id;
        const { company, role, status } = _req.body;

        if (!id || !company || !role || !status) {
            return res.status(400).json({ success:  false, error: 'All data is required' });
        }

        const app = await updateApplication(String(id), company, role, status);

        res.status(201).json({ success: true, data: app });

    } catch (error) {
        next(error);
    }
}

export const deleteApplication = async(_req:Request, res:Response, next:NextFunction) => {
    try {
        const id = _req.params?.id;

        if (!id || Array.isArray(id)) {
            return res.status(400).json({ success:  false, error: 'Application id is required' });
        }

        await removeApplication(id);

        res.json({ success: true, message: 'Application deleted successfully'});
    } catch (error) {
        next(error);
    }
}
