//port config
const port = 3001;
//express config
const exp = require('express');
//config the server application
const app = exp();


app.use(exp.static(__dirname));
app.use(exp.urlencoded({ extended: true }));

app.get('/api/HI',(req,res)=>{
    res.json({message: "Hello"});
})
//my day 
let name = "Dilmani De Silva"
let batch = "25.1"

let username = "";

app.get('/api/HI',(req,res)=>{
    res.json({message: "Hello"});
})


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});


app.post("/submit", (req, res) => {
    username = req.body.username;
    res.redirect("/greet");
});


app.get("/greet", (req, res) => {
   res.send(`
<!DOCTYPE html>
<html>
<head>
<title>Greeting</title>
<link rel="stylesheet" href="/style.css">
</head>

<body>

<div class="container">
<h1>Hello, ${username}!</h1>
<a href="/">Go Back</a>
</div>

</body>
</html>
`);
});


// add a route to respond with name & batch
app.get("/", (req, res) => {
    res.send(`Name: ${name} <br> Batch: ${batch}`);
});
//print in terminal
console.log(`Name: ${name}`);
console.log(`Batch: ${batch}`);

app.listen(port, ()=>{
    console.log(`Server Started At port: ${port} \n Enter Ctrl+c to stop the server`);
});