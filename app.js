const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
require('dotenv').config();
const path = require('path');

const rootDir = require('./utils/pathUtils');

const session = require('express-session');

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 5 * 60 * 1000
    }
}));
app.set('view engine','ejs');
app.set('views','views');

app.use(express.static(path.join(__dirname,'public')));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));




const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/college_info").then(()=>{
  console.log('connection success');
}).catch((err)=>{
  console.log(err);
});

const managementRoutes = require('./Routes/managementRoute')

app.use('/',managementRoutes);

const PORT = process.env.PORT||3000;
app.listen(PORT,()=>{
  console.log(`http://localhost:${PORT}`);
});