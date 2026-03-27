const Article = require('../models/Article')

async function getAll(req, res) {
  const articles = await Article.find().sort({ createdAt: -1 })
  res.render('index', { articles })
}

async function getOne(req, res) {
  try {
    const article = await Article.findById(req.params.id)
    if (!article) return res.status(404).render('404')
    res.render('article', { article })
  } catch {
    res.status(404).render('404')
  }
}

function newForm(req, res) {
  res.render('new')
}

async function create(req, res) {
  const { titre, contenu } = req.body
  if (!titre || !contenu) return res.redirect('/new')
  await Article.create({ titre, contenu })
  res.redirect('/')
}

async function editForm(req, res) {
  try {
    const article = await Article.findById(req.params.id)
    if (!article) return res.status(404).render('404')
    res.render('edit', { article })
  } catch {
    res.status(404).render('404')
  }
}

async function update(req, res) {
  const { titre, contenu } = req.body
  try {
    await Article.findByIdAndUpdate(req.params.id, { titre, contenu })
    res.redirect(`/article/${req.params.id}`)
  } catch {
    res.redirect('/')
  }
}

async function remove(req, res) {
  try {
    await Article.findByIdAndDelete(req.params.id)
  } catch {}
  res.redirect('/')
}

module.exports = { getAll, getOne, newForm, create, editForm, update, remove }
