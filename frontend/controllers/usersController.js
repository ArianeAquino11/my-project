const db = require('../database')

const getMe = (req, res, next) => {
    db.get('SELECT id, name, email, avatar FROM users WHERE id = ?', [req.user.id], (err, user) => {
        if (err) return next(err)
        if (!user) {
            const err = new Error('Usuario no encontrado')
            err.status = 404
            return next(err)
        }
        res.json(user)
    })
}

const getUsers = (req, res, next) => {
    db.all('SELECT id, name, email, avatar FROM users', [], (err, rows) => {
        if (err) return next(err)
        res.json(rows)
    })
}

const createUser = (req, res, next) => {
    const { name } = req.body
    if (!name) {
        const err = new Error('El nombre es requerido')
        err.status = 400
        return next(err)
    }

    db.run('INSERT INTO users (name) VALUES (?)', [name], function(err) {
        if (err) return next(err)
        res.status(201).json({ id: this.lastID, name })
    })
}

const updateUser = (req, res, next) => {
    const { id } = req.params
    const { name } = req.body
    if (!name) {
        const err = new Error('El nombre es requerido')
        err.status = 400
        return next(err)
    }

    db.run('UPDATE users SET name = ? WHERE id = ?', [name, id], function(err) {
        if (err) return next(err)
        if (this.changes === 0) {
            const err = new Error('User not found')
            err.status = 404
            return next(err)
        }
        res.json({ id, name })
    })
}

const deleteUser = (req, res, next) => {
    const { id } = req.params

    db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
        if (err) return next(err)
        if (this.changes === 0) {
            const err = new Error('User not found')
            err.status = 404
            return next(err)
        }
        res.json({ message: 'User deleted successfully' })
    })
}

module.exports = { getUsers, createUser, updateUser, deleteUser, getMe }