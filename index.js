const express = require('express')
const cors = require('cors')
const port =3000
const app = express()

console.log("start");

app.use(express.json());

app.get('/', (req, res) => {
    let hora = obtenerHoraActual()
    res.send(hora)
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

function obtenerHoraActual() {
    const ahora = new Date();
    let payload = {
        hora : ahora.toLocaleTimeString()
    }

    return payload // Retorna hora:minuto:segundo
}