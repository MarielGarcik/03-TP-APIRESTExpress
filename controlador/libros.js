import LibrosMemDAO from '../modelo/DAOs/librosMem.js'

class ControladorLibros {
  #dao

  constructor() {
    this.#dao = new LibrosMemDAO()
  }

  getAll = async (req, res) => {
    try {
      const data = await this.#dao.getAll()
      res.json(data)
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener libros', detalle: error.message })
    }
  }

  getById = async (req, res) => {
    try {
      const libro = await this.#dao.getById(req.params.id)
      if (!libro) return res.status(404).json({ error: 'Libro no encontrado' })
      res.json(libro)
    } catch (error) {
      res.status(500).json({ error: 'Error al buscar libro', detalle: error.message })
    }
  }

  create = async (req, res) => {
    try {
      const nuevo = await this.#dao.create(req.body)
      res.status(201).json(nuevo)
    } catch (error) {
      res.status(500).json({ error: 'Error al crear libro', detalle: error.message })
    }
  }

  update = async (req, res) => {
    try {
      const actualizado = await this.#dao.update(req.params.id, req.body)
      if (!actualizado) return res.status(404).json({ error: 'Libro no encontrado' })
      res.json(actualizado)
    } catch (error) {
      res.status(500).json({ error: 'Error al actualizar libro', detalle: error.message })
    }
  }

  delete = async (req, res) => {
    try {
      const eliminado = await this.#dao.delete(req.params.id)
      if (!eliminado) return res.status(404).json({ error: 'Libro no encontrado' })
      res.json(eliminado)
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar libro', detalle: error.message })
    }
  }
}

export default ControladorLibros
