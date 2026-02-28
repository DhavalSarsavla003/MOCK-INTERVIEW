const express = require('express');
const app = express();
const route = require('./routes/route')
const bodyParser = require('body-parser');
const db = require('./config/db');

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.json());
db();
app.use('/api',route);
app.listen(3000,()=>{
    console.log('Server Is run At localHost//:3000');
})