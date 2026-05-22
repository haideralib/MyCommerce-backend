import express from 'express';
import dotenv from 'dotenv';
import userRoute from './routes/auth.route.js';
import adminRouter from './routes/admin.route.js';
import productRouter from './routes/product.route.js';
import cartRouter from './routes/cart.route.js';
import { dbConnect } from './config/db.config.js';
import { swaggerSpec, swaggerUi } from './config/swagger.config.js';
import morgan from 'morgan';
import { globalErrorHandler } from './middlewares/globalErrorHandler.middleware.js';
import cors from 'cors';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const DB_URL = process.env.DB_URL;

// db-connection
dbConnect(DB_URL!);

// common third-party middlwares
app.use(morgan("dev"));
app.use(express.json());
app.use(cors({
    origin:["http://localhost:5173"],
    credentials:true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
// app.options("*", cors()); // 👈 THIS FIXES PREFLIGHT 404

// routes
app.use("/api/auth", userRoute);
app.use("/api/admin", adminRouter);
app.use("/api/products", productRouter);
app.use("/api/cart", cartRouter);


// documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// global-Error-Handler
app.use(globalErrorHandler);

app.listen(PORT, ()=> console.log(`Server is running on PORT: ${PORT}`));
