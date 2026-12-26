import express, { type Request, type Response, type NextFunction } from 'express';
import applicationsRouter from './routes/applications.routes.js';
import swaggerUi from 'swagger-ui-express';
import { swaggerDocument } from './swagger.js';

const app = express();

app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Attend GET
app.get('/', (req, res) => {
    res.send('Welcome to the Job Tracker API');

});

// Connect all applications routes below /applications
app.use('/applications', applicationsRouter);

// Check if a route does not exist
app.use((_req:Request, res:Response) => {
    res.status(404).json({ success: false, error: "Route not found" });
});

app.use((err:Error, _req:Request, res:Response, next:NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ success: false, error: "Internal server error" });
})

console.log('STORAGE TYPE:' , process.env.STORAGE_TYPE);

app.listen(3000, () => {
    console.log("Server running on port 3000")
});