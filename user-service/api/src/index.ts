import express, { Request, Response } from 'express';
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('User Service Ready! 👤');
});

app.listen(port, () => {
  console.log(`User Service running on port ${port}`);
});
