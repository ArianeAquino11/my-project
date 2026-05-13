const express = require('express')
const router = express.Router()
const { getUsers, createUser, updateUser, deleteUser, getMe } = require('../controllers/usersController')
const authMiddleware = require('../middlewares/authMiddleware')

router.get('/me', authMiddleware, getMe)
router.get('/', authMiddleware, getUsers)
router.post('/', authMiddleware, createUser)
router.put('/:id', authMiddleware, updateUser)
router.delete('/:id', authMiddleware, deleteUser)

module.exports = router