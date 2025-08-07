import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import seoRoutes from './routes/seo.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/seo', seoRoutes);

app.get("/",(req, res)=> {
  res.send("hello world")
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// http://localhost:5000/api/seo/analyze 
