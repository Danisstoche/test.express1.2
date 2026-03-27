const express = require('express')
const router = express.Router()
const ctrl = require('../controllers/articleController')

router.get('/', ctrl.getAll)
router.get('/new', ctrl.newForm)
router.post('/new', ctrl.create)
router.get('/article/:id', ctrl.getOne)
router.get('/article/:id/edit', ctrl.editForm)
router.post('/article/:id/edit', ctrl.update)
router.post('/article/:id/delete', ctrl.remove)

module.exports = router
