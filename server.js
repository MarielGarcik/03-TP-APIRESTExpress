import express from 'express'
import RouterLibros from './router/libros.js'

const app = express()
const PORT = 8080

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

const routerLibros = new RouterLibros()
app.use('/libros', routerLibros.getRouter())

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`)
})
