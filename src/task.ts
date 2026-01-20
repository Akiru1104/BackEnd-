import cors from "cors";
import { configDotenv } from "dotenv";
import expresss, { Application, Request, Response } from "express";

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

app.post("/create-api", async (req: Request, res: Response) => {
  let task = {
    id: 1,
    title: "Sample Task",
    description: "This is a sample task description.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    completed: false,
  };

  res.status(200).send(req.body);
});

app.put("/update-api", async (req: Request, res: Response) => {
  let task = {
    id: 1,
    title: "Sample Task",
    description: "This is a sample task description.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    completed: false,
  };

  task = { ...task, ...req.body };
  res.send(task);
});

app.delete("/delete-api", async (req: Request, res: Response) => {
  res.status(200).send("Task Deleted");
});

app.get("/get-api", async (req: Request, res: Response) => {
  const tasks = [
    {
      id: 1,
      title: "Sample Task 1",
      description: "This is a sample task description 1.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completed: false,
    },
    {
      id: 2,
      title: "Sample Task 2",
      description: "This is a sample task description 2.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completed: true,
    },
  ];
  res.status(200).send({ tasks: tasks });
});

app.get("/search-api", async (req: Request, res: Response) => {
  const tasks = [
    {
      id: 1,
      title: "Sample Task 1",
      description: "This is a sample task description 1.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completed: false,
    },
    {
      id: 2,
      title: "Sample Task 2",
      description: "This is a sample task description 2.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completed: true,
    },
  ];
  res.status(200).send({ tasks: tasks });
});

app.listen(port, () => console.log(`http://localhost:${port}`));
