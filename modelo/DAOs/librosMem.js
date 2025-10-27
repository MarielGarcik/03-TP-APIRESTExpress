class LibrosMemDAO {
  #libros

  constructor() {
    this.#libros = [
      { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", anio: 1967 },
      { id: 2, titulo: "El Aleph", autor: "Jorge Luis Borges", anio: 1949 }
    ]
  }

  async getAll() {
    return this.#libros
  }

  async getById(id) {
    return this.#libros.find(l => l.id == id)
  }

  async create(data) {
    const id = this.#libros.length ? this.#libros[this.#libros.length - 1].id + 1 : 1
    const nuevo = { id, ...data }
    this.#libros.push(nuevo)
    return nuevo
  }

  async update(id, data) {
    const index = this.#libros.findIndex(l => l.id == id)
    if (index === -1) return null
    this.#libros[index] = { id: Number(id), ...data }
    return this.#libros[index]
  }

  async delete(id) {
    const index = this.#libros.findIndex(l => l.id == id)
    if (index === -1) return null
    return this.#libros.splice(index, 1)[0]
  }
}

export default LibrosMemDAO
