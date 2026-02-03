import express from 'express';
import routes from './routes.js';
import cors from 'cors';

const app = express();
const port = 5000;
const host = 'localhost';

//menangani blockedd CORS
app.use(cors({
  origin: '*',
}));

app.use(express.json());
app.use('/', routes);


app.listen(port, () => {
  console.log(`server running at http://${host}:${port}`);
});

