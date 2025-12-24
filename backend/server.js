const express = require('express');
const cors = require('cors');
 
const app = express();
 
//middleware
app.use(cors());
app.use(express.json());
 
app.get('/api/hello', (req, res) => {
    res.json({
        message: 'Hello from Express Backend'
    })
})
 
app.post('/api/login', (req, res) => {
    const { username } = req.body;
    res.json({
        status: 'Success',
        user: username
    })
})
 
app.listen(3000, () => {
    console.log('Express is running');
})