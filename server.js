const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello Git Workshop! 691');
});

app.get('/products', (req, res) => res.send('Product List'));

app.post('/login', (req, res) => {
    res.send('Login Success');
});

//มาร์คกาละเบิดเปิดการมองเห็น
app.listen(3000, () => console.log('Run!'));