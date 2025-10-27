import express from 'express'
import ControladorLibros from '../controlador/libros.js'

class RouterLibros {
  #router
  #controlador

  constructor() {
    this.#router = express.Router()
    this.#controlador = new ControladorLibros()

    this.#router.get('/', this.#controlador.getAll)
    this.#router.get('/:id', this.#controlador.getById)
    this.#router.post('/', this.#controlador.create)
    this.#router.put('/:id', this.#controlador.update)
    this.#router.delete('/:id', this.#controlador.delete)
  }

  getRouter() {
    return this.#router
  }
}

export default RouterLibros
