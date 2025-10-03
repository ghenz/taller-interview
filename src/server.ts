import express, { Request, Response } from 'express';
import { randomUUID } from 'crypto';

const PORT = 3000;
const app = express();

const tasks: Task[] = [];

app.use(express.json());

app.post('/tasks', (req: Request, res: Response) => {
  const { title, description } = req.body;
  const newTask: Task = {
    id: randomUUID(),
    title,
    description,
    createdAt: new Date(),
    updatedAt: new Date(),
    status: 'pending'
  }

  tasks.push(newTask);

  res.status(201).json(newTask);
})

app.get('/tasks', (req: Request, res: Response) => {
  res.json(tasks);
});


app.get('/tasks/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const task = tasks.find(task => task.id === id);
  if (!task) {
    res.status(404).json({message: 'Task not found'});
  }

  res.json(task);
})

app.patch('tasks/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  const taskIndex = tasks.findIndex(task => task.id === id);
  if (taskIndex === -1) {
    return res.status(404).json({message: 'Task not found'});
  }

  tasks[taskIndex].status = status;
  tasks[taskIndex].updatedAt = new Date();

  res.json(tasks[taskIndex]);
})

app.delete('/tasks/:id', (req: Request, res: Response) => {
  const { id } = req.params;

  const taskIndex = tasks.findIndex(task => task.id === id);
  if (taskIndex === -1) {
    return res.status(404).json({message: 'Task not found'});
  }

  tasks.splice(taskIndex, 1);
  res.status(204).send();
})


app.listen(PORT, () => { 
  console.log(`Server is running on port: ${PORT}`);
});