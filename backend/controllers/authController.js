const db = require('../database')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// POST /auth/register
const register = (req, res, next) => {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
        const err = new Error('Todos los campos son requeridos')
        err.status = 400
        return next(err)
    }

    const hashedPassword = bcrypt.hashSync(password, 10)

    db.run(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hashedPassword],
        function(err) {
            if (err) {
                if (err.message.includes('UNIQUE')) {
                    const error = new Error('El email ya está registrado')
                    error.status = 400
                    return next(error)
                }
                return next(err)
            }

            const token = jwt.sign(
                { id: this.lastID, email },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            )

            res.status(201).json({ token })
        }
    )
}

// POST /auth/login
const login = (req, res, next) => {
    const { email, password } = req.body

    if (!email || !password) {
        const err = new Error('Email y contraseña son requeridos')
        err.status = 400
        return next(err)
    }

    db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
        if (err) return next(err)

        if (!user) {
            const err = new Error('Credenciales incorrectas')
            err.status = 401
            return next(err)
        }

        const validPassword = bcrypt.compareSync(password, user.password)
        if (!validPassword) {
            const err = new Error('Credenciales incorrectas')
            err.status = 401
            return next(err)
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        )

        res.json({ token })
    })
}

module.exports = { register, login }