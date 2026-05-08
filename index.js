const express = require('express');
const PORT = 3000;
const password = "admin123"
const app = express()
app.get('/',(req,res)=>{
console.log("yo")
})
app.listen(3000,()=>{
console.log(`server is connected on ${PORT}`);
})
