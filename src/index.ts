import cors from "cors";
import { configDotenv } from "dotenv";
import express, { Application, Request, Response } from "express";

configDotenv();

const app: Application = express();

const port = 8000;

app.use(cors());
app.use(express.json());

app.post("/discover", async (req: Request, res: Response) => {
  const user = {
    name: "test",
    email: "test@example.com",
    password: "123456",
  };
  res.send(user);
});

app.put("/update", async (req: Request, res: Response) => {
  let user = {
    name: "test",
    email: "test@example.com",
    password: "123456",
  };
  user = { ...user, ...req.body };
  res.send(user);
});

app.post("/create", async (req: Request, res: Response) => {
  let user = {
    name: "name",
    email: "test@example.com",
    password: "123456",
  };

  res.status(200).send(req.body);
});

app.delete("/remove", async (req: Request, res: Response) => {
  res.status(200).send("Deleted");
});

app.get("/status", async (req: Request, res: Response) => {
  const user = [
    {
      name: "name",
      email: "test@example.com",
      password: "123456",
    },
    {
      name: "name",
      email: "test@example.com",
      password: "123456",
    },
  ];
  res.status(200).send({ user: user });
});

app.get("/search", async (req: Request, res: Response) => {
  const user = [
    {
      id: 1,
      name: "name1",
      email: "test@example.com",
      password: "123456",
    },
    {
      id: 2,
      name: "name2",
      email: "test@example.com",
      password: "123456",
    },
    {
      id: 3,
      name: "name3",
      email: "test@example.com",
      password: "123456",
    },
    {
      id: 4,
      name: "name4",
      email: "test@example.com",
      password: "123456",
    },
    {
      id: 5,
      name: "name5",
      email: "test@example.com",
      password: "123456",
    },
  ];
  res
    .status(200)
    .send({ user: user.find((number) => req.body.id === number.id) });
});

app.listen(port, () => console.log("http://localhost:8000"));
