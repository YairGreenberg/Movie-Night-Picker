import express from 'express';
import cors from 'cors';
import fs from 'fs'; 

const app = express();
app.use(cors());

const moviesData = JSON.parse(fs.readFileSync('./data/data.json', 'utf8'));

app.get('/api/movies', (req, res) => {
    res.json(moviesData);
});

console.log( moviesData.length );

app.listen(5001, () => console.log('Server running on port 5001'));