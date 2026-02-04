//start server
require('dotenv').config();
const app= require('./src/app');  //const 'app' here isn't mandatory, can be be named whatever
//importing connectDB and calling it
const connectDB= require('./src/db/db');
connectDB();

app.listen(3000, ()=>{
    console.log("server is running on port 3000");
})

//command to start server: npx nodemon server.js
//command tracks any changes in js files and starts server up to date