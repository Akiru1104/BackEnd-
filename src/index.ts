import cors from "cors";
import { configDotenv } from "dotenv";
import expresss, { Application, Request, Response } from "express";
import connectToMongoDB from "./mongodb";
import { foodRouter } from "./router/food.router";
import { cartRouter } from "./router/cart.router";

configDotenv();

const app: Application = expresss();

const port = 9000;

app.use(cors());
app.use(expresss.json());

const taskData = {
  id: Number,
  title: String,
  description: String,
  createdAt: String,
  updatedAt: String,
  completed: Boolean,
};

app.use("/food", foodRouter);
app.use("/cart", cartRouter);

app.listen(port, () => {
  connectToMongoDB();
  console.log(`http://localhost:${port}`);
});
