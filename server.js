const express = require("express")
const app = express()

app.use(express.static('public'));

// app.use(express.static('public')) // serves all static files from public folder


// app.get('/test',(req,res) => {
//     res.send('<p>Success!</p>')
// })

// app.get('/',(req,res) => {
//     res.send('Welcome to my application bader')
// })

app.get('/about',(req,res) => {
    res.sendFile(__dirname + '/views/about.html')
})

app.get('/',(req,res) => {
    res.sendFile(__dirname + '/views/index.html')
})




app.listen(3000,()=>{
    console.log('express')
})