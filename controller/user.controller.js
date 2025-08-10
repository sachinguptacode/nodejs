import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";

import bcrypt from "bcrypt";

const createUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const prisma = new PrismaClient();
    if (!name || !email || !password) {
      return res
        .status(401)
        .json({ success: false, message: "all field require" });
    }
    const existUser = await prisma.signup.findUnique({
      where: { email: email },
    });

    if (existUser) {
      return res.status(402).json({
        success: false,
        message: "email is all ready exist try new email",
      });
    }
    const salt = bcrypt.genSaltSync(10);
    const hasPassword = bcrypt.hashSync(password, salt);

    // console.log(hasPassword);
    let createUser = await prisma.signup.create({
      data: {
        name: name,
        email: email,
        password: hasPassword,
      },
    });

    if (!createUser) {
      return res
        .status(501)
        .json({ success: false, message: "user is not create" });
    }

    const token = jwt.sign(createUser, process.env.JWT_TOKEN, {
      expiresIn: "10d",
    });

    console.log(token);
    return res.status(201).json({
      success: true,
      message: "user is create",
      data: createUser,
      token: token,
    });
  } catch (error) {
    console.log("error : ", error);
    return res
      .status(404)
      .json({ success: false, message: "something went worng" });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const prisma = new PrismaClient();
  try {
    if (!email || !password) {
      return res
        .status(403)
        .json({ success: false, message: "all field required" });
    }

    const exitEmail = await prisma.signup.findUnique({
      where: {
        email: email,
      },
    });

    if (!exitEmail) {
      return res.status(501).json({
        success: false,
        message: "your email not correct please tyr agian",
      });
    }
    if (password != exitEmail.password) {
      return res.status(501).json({
        success: false,
        message: "your password is not Match try again",
      });
    }

    res
      .status(201)
      .json({ success: true, message: "login successfull", data: exitEmail });
  } catch (error) {
    console.log("error : ", error);
    return res
      .status(401)
      .json({ success: false, message: "something went wrong" });
  }
};

const updataUser = async (req, res) => {
  const { name } = req.body;
  const id = Number(req.params.id);
  console.log(typeof id);
  try {
    const prisma = new PrismaClient();
    if (!name) {
      return res
        .status(402)
        .json({ success: false, message: "name is required" });
    }

    let update = await prisma.signup.update({
      where: {
        id: id,
      },
      data: { name: name },
    });
    return res
      .status(201)
      .json({ success: true, message: "update successfull", data: update });
  } catch (error) {
    console.log("error : ", error);
    return res
      .status(401)
      .json({ success: false, message: "something went wrong" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const prisma = new PrismaClient();
    await prisma.signup.deleteMany({});
    return res.status(201).json({ success: true, message: "all user delete" });
  } catch (error) {
    console.log("error : ", error);
    return res
      .status(401)
      .json({ success: false, message: "something went wrong" });
  }
};

export { createUser, login, deleteUser, updataUser };
