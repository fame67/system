const express = require('express');
const PORT = 3000;
const app = express()
app.get('/',(req,res)=>{
console.log("yo")
})
app.post('/add',(req,res)=>{
  const{name,email}=req.body;
  res.send({
    message: "Data received",
    name,
    email
  })
})
console.log("checking-1");
app.listen(3000,()=>{
console.log(`server is connected on ${PORT}`);
})
