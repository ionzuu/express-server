// Express server
const express = require('express');
const app = express();
const PORT = 3000;

// Primary Route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// About me Route
app.get('/about', (req, res) => {
    res.send('About me :)');
});

// JSON Route
app.get('/api', (req, res) => {
    res.json({
        name: 'Jonathan',
        message: 'Hello World',
    })
})

// Server
app.listen(PORT, () => {
    console.log(`Express Serer hosted on http://localhost:${PORT}`);
})