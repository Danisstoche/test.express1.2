const express = require('express')
const path = require('path')
const mongoose = require('mongoose')
const articleRoutes = require('./routes/articles')

const app = express()

const MONGO_URI = 'mongodb://localhost:27017/blog'

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connecté'))
  .catch(err => console.log('Erreur MongoDB:', err))

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.urlencoded({ extended: true }))
app.use('/', articleRoutes)

app.listen(3000, () => console.log('http://localhost:3000'))
