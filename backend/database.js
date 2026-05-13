require('dotenv').config()
const sqlite3 = require('sqlite3').verbose()

const db = new sqlite3.Database(process.env.DB_PATH, (err) => {
    if (err) {
        console.error('Error conectando a la BD:', err.message)
    } else {
        console.log('Conectado a SQLite')
    }
})

db.run(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        avatar TEXT DEFAULT NULL
    )
`)

db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        done INTEGER DEFAULT 0,
        priority TEXT DEFAULT 'media',
        user_id INTEGER,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )
`)

module.exports = db