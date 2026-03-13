//port config
const port = 3001;
//express config
const exp = require('express');
//config the server application 
const app = exp();

const name = "Isumi";
const batch = "25.1";

//old way
app.listen(port, ()=>{
    console.log(`Server started At Port: ${port}`)
});

app.listen(name,batch, ()=>{
    console.log(`My name is ${name} and my batch is ${batch}`)
});

app.get('/api/HI',(req,res)=>{
    res.json({message:"HELLO"});
})