const express = require('express')
const router = express.Router()
const multer = require('multer')
const path = require('path')
const db = require('../database')
const authMiddleware = require('../middlewares/authMiddleware')

const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        cb(null, `avatar-${req.user?.id}-${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({ storage })

router.post('/', authMiddleware, upload.single('avatar'), (req, res, next) => {
    const avatarUrl = `http://localhost:4000/uploads/${req.file.filename}`
    
    db.run(
        'UPDATE users SET avatar = ? WHERE id = ?',
        [avatarUrl, req.user.id],
        function(err) {
            if (err) return next(err)
            res.json({ avatar: avatarUrl })
        }
    )
})

module.exports = router