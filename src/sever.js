// const express =require('express')
import express from 'express'
const app = express()

const hostname = 'localhost'
const port = 8080

app.get('/',function(req,res){
    res.send('<h1>Hello word sadas</h1>')
})

app.listen(port,hostname, () => {
    console.log(`Hello sever running at ${hostname}:${port}`);
    
})