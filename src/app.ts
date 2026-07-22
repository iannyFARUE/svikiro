import express, { type Express, type Request, type Response } from 'express';
import userRoutes from './routes/users.ts'
import bodyParser from 'body-parser';


const app: Express = express();

app.use(bodyParser.json())
app.use(userRoutes)


app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});


app.listen(3000);