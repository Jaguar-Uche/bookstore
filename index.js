import express from "express";
import { mongoDBURL } from "./config.js";
import mongoose from "mongoose";
import booksRoute from "./Routes/booksRoute.js";
import cors from "cors";

const PORT = process.env.PORT || 5555;
const app = express();
app.use(express.json());
app.use(cors());//remove this before deployment
// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     methods: ['GET', 'POST','PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type'],
//   })
// );

app.listen(PORT, () => {
  console.log("App is listening to port " + PORT);
});

app.get("/", (req, res) => {
  console.log(req);
  return res.status(234).send("Welcome to THE Book Store");
});

app.use("/books", booksRoute);

mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("App is connected to database");
  })
  .catch((error) => {
    console.log(error);
  });
