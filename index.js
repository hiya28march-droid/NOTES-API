const express = require('express');

const app = express();
app.use(express.json());
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello from Notes API!');
});
let notes=[];
app.get('/notes',(req,res)=> {
    res.json(notes);
})

app.post('/notes', (req,res) => {
    const newNote=req.body;
    notes.push(newNote);
    res.json(newNote);
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

