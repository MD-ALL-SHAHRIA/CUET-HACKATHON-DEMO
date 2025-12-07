import express, { Request, Response } from 'express';
const app = express();
const port = process.env.PORT || 3001;

app.get('/', (req: Request, res: Response) => {
  res.send('Order Service Ready! 📦');
});

app.listen(port, () => {
  console.log(`Order Service running on port ${port}`);
});
