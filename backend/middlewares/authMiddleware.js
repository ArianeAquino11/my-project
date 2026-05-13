const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if (!token) {
        const err = new Error('Token requerido')
        err.status = 401
        return next(err)
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            const error = new Error('Token inválido')
            error.status = 403
            return next(error)
        }
        req.user = user
        next()
    })
}

module.exports = authMiddleware