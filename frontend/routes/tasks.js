const express = require('express')
const router = express.Router()
const { getTasks, createTask, toggleTask, deleteTask } = require('../controllers/tasksController')
const authMiddleware = require('../middlewares/authMiddleware')

router.get('/', authMiddleware, getTasks)
router.post('/', authMiddleware, createTask)
router.patch('/:id/toggle', authMiddleware, toggleTask)
router.delete('/:id', authMiddleware, deleteTask)

module.exports = router