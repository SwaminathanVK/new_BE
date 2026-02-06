import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connnectDB from './Config/Database.js';
import authRouter from './Routes/AuthRoute.js';
import dashboardRoute from './Routes/DashboardRoute.js';

connnectDB();


dotenv.config();
const app = express();

app.use(express.json());

app.use(cors());

app.use("/api/auth", authRouter);
app.use("/api/dashboard", dashboardRoute)




const port = process.env.PORT || 3000;
app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`);
});