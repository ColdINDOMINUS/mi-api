import express from 'express'
import * as c from '../controllers/usuarios.controller.js'

const router = express.Router()

router.get('/usuarios', c.getAll)
router.get('/usuarios/:id', c.getOne)
router.post('/usuarios', c.create)
router.put('/usuarios/:id', c.update)
router.delete('/usuarios/:id', c.remove)

export default router
