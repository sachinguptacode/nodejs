import {
  createUser,
  deleteUser,
  login,
  updataUser,
} from "../controller/user.controller.js";
import express from "express";

const userRouter = express.Router();

userRouter.post("/signup", createUser);
userRouter.post("/login", login);
userRouter.delete("/delete-user", deleteUser);
userRouter.put("/update-user/:id", updataUser);

export { userRouter };
