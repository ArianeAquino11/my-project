const db = require('../database')

const getTasks = (req, res, next) => {
    db.all('SELECT * FROM tasks ORDER BY id DESC', [], (err, rows) => {
        if (err) return next(err)
        res.json(rows)
    })
}

const createTask = (req, res, next) => {
    const { title, priority } = req.body
    if (!title) {
        const err = new Error('El título es requerido')
        err.status = 400
        return next(err)
    }

    db.run(
        'INSERT INTO tasks (title, priority, user_id) VALUES (?, ?, ?)',
        [title, priority || 'media', req.user.id],
        function(err) {
            if (err) return next(err)
            res.status(201).json({ id: this.lastID, title, priority: priority || 'media', done: 0 })
        }
    )
}

const toggleTask = (req, res, next) => {
    const { id } = req.params

    db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, task) => {
        if (err) return next(err)
        if (!task) {
            const err = new Error('Tarea no encontrada')
            err.status = 404
            return next(err)
        }

        db.run(
            'UPDATE tasks SET done = ? WHERE id = ?',
            [task.done === 0 ? 1 : 0, id],
            function(err) {
                if (err) return next(err)
                res.json({ ...task, done: task.done === 0 ? 1 : 0 })
            }
        )
    })
}

const deleteTask = (req, res, next) => {
    const { id } = req.params

    db.run('DELETE FROM tasks WHERE id = ?', [id], function(err) {
        if (err) return next(err)
        if (this.changes === 0) {
            const err = new Error('Tarea no encontrada')
            err.status = 404
            return next(err)
        }
        res.json({ message: 'Tarea eliminada' })
    })
}

module.exports = { getTasks, createTask, toggleTask, deleteTask }