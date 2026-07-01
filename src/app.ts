import cookieParser from "cookie-parser";
import cors from "cors";
import express, { Application, Request, Response } from "express";
import config from "./config";
import  HttpStatus  from "http-status";
import { prisma } from "./lib/prisma";
import bcrypt from "bcryptjs";
import { userRout } from "./modules/user/user.route";
import { authRoutes } from "./modules/auth/auth.route";
export const app: Application = express();
app.use(express.json());
app.use(
  express.urlencoded({
    extended: true,
  }),
);
app.use(cookieParser());
app.use(
  cors({
    origin: config.app_url,
    credentials: true,
  }),
);
app.get("/", async (req: Request, res: Response) => {
  const user = await prisma.user.findMany();
  console.log(user);
  res.send("hellow world");
});
app.use("/api/user",userRout),
app.use("/api/auth",authRoutes)
