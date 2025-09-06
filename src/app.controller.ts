import { resolve } from "path";
import { config } from "dotenv";
config({ path: resolve("./config/.env") });
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { AppError } from "./utils/classError";
import userRouter from "./modules/users/user.controller";
import connectDB from "./DB/connection.db";

const app: express.Application = express();
const PORT: string | number = process.env.PORT || 5000;
const limiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 10, // limit each IP to 10  requests per windowMs
  message: {
    error: "Too many requests from this IP, please try again after 5 minutes",
  },
  statusCode: 429,
  legacyHeaders: false,
});

const bootstrap = async () => {
  app.use(express.json());
  app.use(cors());
  app.use(helmet());
  app.use(limiter);

  app.get("/", (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({ message: "Welcome to my Social Media API" });
  });

  app.use("/users", userRouter);

  await connectDB();

  app.use("{/*demo}", (req: Request, res: Response, next: NextFunction) => {
    throw new AppError(`Route ${req.originalUrl} not found`, 404);
  });

  app.use((err: AppError, req: Request, res: Response, next: NextFunction) => {
    res
      .status((err.statusCode as unknown as number) || 500)
      .json({ message: err.message, stack: err.stack });
  });

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

export default bootstrap;
