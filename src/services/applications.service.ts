import fs from 'node:fs/promises';
import path from 'path';
import mysql, { type ResultSetHeader } from 'mysql2/promise';

const DATA_FILE = path.resolve('data', 'applications.json');

export type JobApplication = {
    id: string,
    company: string,
    role: string,
    status: 'applied' | 'interview' | 'offer' | 'rejected',
    createdAt: string
};

export type NewJobApplication = Omit<JobApplication, 'id' | 'createdAt'>;

// HELPERS
export const findAll = async(): Promise<JobApplication[]> => {
    if (process.env.STORAGE_TYPE === 'db') {
       const connection = await getConnection();
       const [rows] = await connection.query(
        'SELECT id, company, role, status, createdAt FROM job_application'
       );
       await connection.end();
       return rows as JobApplication[];
    }
    return await readFile();
};

export const findById = async(id:string): Promise<JobApplication|undefined> => {
    if (process.env.STORAGE_TYPE === 'db') {
        const connection = await getConnection();
        const [rows] = await connection.query(
            'SELECT id, company, role, status, createdAt FROM job_application WHERE id=?',
            [id]
        );
        await connection.end();
        return (rows as JobApplication[])[0];
    }
    const apps = await readFile();
    return apps.find((item: JobApplication) => String(item.id) === id); 
}

export const findByStatus = async(status:string): Promise<JobApplication[]> => {
    if (process.env.STORAGE_TYPE === 'db') {
        const connection = await getConnection();
        const [rows] = await connection.query(
            'SELECT id, company, role, status, createdAt FROM job_application WHERE status=?',
            [status]
        );
        await connection.end();
        return rows as JobApplication[];
    }

    const apps = await readFile();
    const filteredApps = apps.filter((item: JobApplication) => item.status === status);
    return filteredApps;
}

export const insertApplication = async(newApp:NewJobApplication): Promise<JobApplication|undefined> => {
    if (process.env.STORAGE_TYPE === 'db') {
        const connection = await getConnection();
        const [result] = await connection.execute<ResultSetHeader>(
            'INSERT INTO job_application(company, role, status) VALUES(?,?,?)', 
            [newApp.company, newApp.role, newApp.status]);
        await connection.end();
        
        const lastId = result.insertId;
        return await findById(String(lastId));
    }

    return await addRecordInFile(newApp);
}

export const updateApplication = async(
    id:string, 
    company:string, 
    role:string, 
    status:JobApplication['status']
): Promise<JobApplication|undefined> => {
    
    if (process.env.STORAGE_TYPE === 'db') {
        const connection = await getConnection();
        await connection.execute<ResultSetHeader>(
            'UPDATE job_application SET company=?, role=?, status=? WHERE id=?',
            [company, role, status, id]);
        await connection.end();

        return findById(id);
    }

    await updateRecordInFile(id, company, role, status);
    return findById(id);
}

export const removeApplication = async(id:string): Promise<void> => {
    if (process.env.STORAGE_TYPE === 'db') {
        const connection = await getConnection();
        await connection.execute<ResultSetHeader>(
            'DELETE FROM job_application WHERE id = ?',
            [id]);
        await connection.end();
    }

    deleteRecordInFile(id);
}

const readFile = async(): Promise<JobApplication[]> => {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data);
        
    } catch {
        return [];
    }
};

const addRecordInFile = async(app:NewJobApplication): Promise<JobApplication> => {
    const apps = await readFile();

    const last = structuredClone(apps)
        .sort((a:JobApplication,b:JobApplication) => Number(b.id) - Number(a.id));
    
    const lastId = (last && last.length > 0) ? Number((last[0] as JobApplication).id) + 1 : 1;

    const newApp: JobApplication = {
        id: String(lastId), //crypto.randomUUID(),
        //...app,
        company: app.company,
        role: app.role,
        status: app.status,
        createdAt: (() => {
            const d = new Date();
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`; 
        })()
    };
    
    apps.push(newApp);  

    await writeFile(apps);
    return newApp;
}

const updateRecordInFile = async (
    id:string, 
    company:string, 
    role:string, 
    status:JobApplication['status']
): Promise<void> => {
    const apps = await readFile();

    const index = apps.findIndex((item) => String(item.id) === String(id));
    const current = (index >= 0) ? apps[index] : null;

    if (!current) {
        return;
    }

    current.company = company;
    current.role = role;
    current.status = status;

    apps[index] = {
        ...apps[index],
        ...current,
        id: current.id
    };

    await writeFile(apps);
}

const deleteRecordInFile = async(id:string) => {
    const apps = await readFile();

    const index = apps.findIndex((item) => String(item.id) === String(id));
    if (index === -1) {
        return false;
    }

    apps.splice(index, 1);
    writeFile(apps);
}

const writeFile = async(data: JobApplication[]):Promise<void> => {
    await fs.mkdir(path.dirname(DATA_FILE), {recursive: true});
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

const getConnection = async() => {
    return mysql.createConnection({
        host: process.env.DB_HOST ?? '',
        port: Number(process.env.DB_PORT ?? 3306),
        user: process.env.DB_USER ?? '',
        password: process.env.DB_PASSWORD ?? '',
        database: process.env.DB_NAME ?? '',
        dateStrings: true, // Return only date string not full date
        ssl: {
            rejectUnauthorized: false
        }
    });
};
