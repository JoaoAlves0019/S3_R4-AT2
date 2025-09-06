const express = require('express'); // Express no projeto 
const app = express(); // Express iniciado 

const PORT = 8081;



app.listen(PORT, ()=>{
    console.log (`Servidor de produtos rodando em http://localhost:${PORT}`);
})