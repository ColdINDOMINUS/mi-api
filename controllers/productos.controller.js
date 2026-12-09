import db from '../db.js'

export const getAll = async (req, res) => {
    const [rows] = await db.query(`
        SELECT
            p.id,
            p.nombre,
            p.precio,
            c.nombre AS categoria
        FROM productos p
        JOIN categorias c
            ON p.categoria_id = c.id
    `)

    res.json(rows)
}

export const getOne = async (req, res) => {
    const { id } = req.params

    const [rows] = await db.query(
        'SELECT * FROM productos WHERE id = ?',
        [id]
    )

    if (rows.length === 0) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        })
    }

    res.json(rows[0])
}

export const create = async (req, res) => {
    const { nombre, precio, categoria_id } = req.body

    // Comprobar que la categoría exista
    const [categorias] = await db.query(
        'SELECT * FROM categorias WHERE id = ?',
        [categoria_id]
    )

    if (categorias.length === 0) {
        return res.status(400).json({
            mensaje: 'La categoría no existe'
        })
    }

    // Insertar el producto
    const [result] = await db.query(
        'INSERT INTO productos (nombre, precio, categoria_id) VALUES (?, ?, ?)',
        [nombre, precio, categoria_id]
    )

    res.status(201).json({
        id: result.insertId,
        nombre,
        precio,
        categoria_id
    })
}

export const update = async (req, res) => {
    const { id } = req.params
    const { nombre, precio, categoria_id } = req.body

    // Comprobar que el producto exista
    const [productos] = await db.query(
        'SELECT * FROM productos WHERE id = ?',
        [id]
    )

    if (productos.length === 0) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        })
    }

    // Comprobar que la categoría exista
    const [categorias] = await db.query(
        'SELECT * FROM categorias WHERE id = ?',
        [categoria_id]
    )

    if (categorias.length === 0) {
        return res.status(400).json({
            mensaje: 'La categoría no existe'
        })
    }

    // Actualizar producto
    await db.query(
        'UPDATE productos SET nombre = ?, precio = ?, categoria_id = ? WHERE id = ?',
        [nombre, precio, categoria_id, id]
    )

    res.json({
        actualizado: true
    })
}

export const remove = async (req, res) => {
    const { id } = req.params

    const [result] = await db.query(
        'DELETE FROM productos WHERE id = ?',
        [id]
    )

    if (result.affectedRows === 0) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        })
    }

    res.status(204).send()
}
