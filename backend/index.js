
const dotenv = require('dotenv')
dotenv.config()
const express = require('express')
const cors = require('cors')        
const app = express()
const errorHandler = require('./middlewares/errorHandler')
const path = require('path')

app.use(cors())                     
app.use(express.json())

const usersRouter = require('./routes/users')
const authRouter = require('./routes/auth')
const tasksRouter = require('./routes/tasks')
const uploadRouter = require('./routes/upload')


app.use('/users', usersRouter)
app.use('/auth', authRouter)
app.use('/tasks', tasksRouter)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use('/upload', uploadRouter)


app.get('/', (req, res) => {
    res.send('API funcionando')
})

app.use((req, res) => {
    res.status(404).json({ error: { message: 'Ruta no encontrada', status: 404 } })
})

app.use(errorHandler)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`)
})