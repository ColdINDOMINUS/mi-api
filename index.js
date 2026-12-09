import express from 'express'
import usuariosRouter from './routes/usuarios.routes.js'
import productosRouter from './routes/productos.routes.js'

const app = express()

// Permite recibir información en formato JSON
app.use(express.json())

// Registrar las rutas de usuarios
app.use(usuariosRouter)

// Registrar las rutas de productos
app.use(productosRouter)


// Puerto del servidor
const port = 3000

app.listen(port, () => {
    console.log(`API lista en http://localhost:${port}`)
})
