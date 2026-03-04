// const express = require('express')
import express from  'express';
const app = express()
const port = 3000

app.get('/', (req, res) => {
// res.send('<h1>Hola ADSO</h1>')
    res.json({hola:"Hola"})
})

app.get('/saludo', function (a,b){
    b.json({
        "saludos" : "Hola personas"
    })
})

app.get('/usuarios', (req, res) =>{
    res.json([
        {name: "jhon", age: 40},
        {name: "marcela" , age: 20},
        {name: "julian", age:15}
    ])
})

app.listen(port, () => {
console.log(`Example app listening on port ${port}`)
})
        