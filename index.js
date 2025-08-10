// index.js

import express from "express";
import { configDotenv } from "dotenv";
import { userRouter } from "./router/user.router.js";
configDotenv();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1", userRouter);

const port = process.env.PORT || 7000;
app.listen(port, () => {
  console.log(`server runing on port ${port}`);
});
// import { PrismaClient } from "@prisma/client";
// const prisma = new PrismaClient();

// async function main() {
//   const user = await prisma.signup.create({
//     data: {
//       name: "Sachin",
//       email: "sachin@example.com",
//       password: "secret123",
//     },
//   });

//   console.log("User created:", user);
// }

// main()
//   .catch((e) => {
//     console.error(e);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });
