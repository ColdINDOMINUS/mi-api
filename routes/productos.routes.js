import express from 'express'
import * as c from '../controllers/productos.controller.js'

const router = express.Router()

router.get('/productos', c.getAll)
router.get('/productos/:id', c.getOne)
router.post('/productos', c.create)
router.put('/productos/:id', c.update)
router.delete('/productos/:id', c.remove)

export default router
