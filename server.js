const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello Git Workshop! 691');
});

app.listen(3000, () => console.log('Run!'));