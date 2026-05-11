require('dotenv').config()

const express = require('express')
const app = express()
const port = process.env.PORT || 4000

app.get('/', (req,res)=>{
    res.send('Hello world!');
})

app.get('/chatgpt', (req, res)=>{
    res.send('You are accessing ChatGPT!');
})
app.get('/login',(req,res)=>{
    res.send('Please login!')
})

app.listen(port, () => {
    console.log(`Application listening at port ${port}`)
})