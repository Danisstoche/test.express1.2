const mongoose = require('mongoose')

const articleSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  contenu: { type: String, required: true },
}, { timestamps: true })

module.exports = mongoose.model('Article', articleSchema)
