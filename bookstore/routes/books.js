const express = require('express');
const router = express.Router();
const api = require('../services/api').books;

router.get('/', async (req, res, next) => {
  try {
    const books = await api.list();
    res.render('books/list', {books, message: req.query.message});
  } catch (err) {
    next(err);
  }
});

router.get('/new', (req, res) => {
  res.render('books/new', {error: null});
});

router.post('/', async (req, res) => {
  try {
    const {title, author} = req.body;
    await api.create({title, author});
    res.redirect('/books?message=' + encodeURIComponent('Livre ajouté avec succès'));
  } catch (err) {
    res.render('books/new', {error: "Impossible de créer le livre (titre et auteur requis)."});
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const book = await api.get(req.params.id);
    res.render('books/detail', {book});
  } catch (err) {
    next(err);
  }
});

router.get('/:id/edit', async (req, res, next) => {
  try {
    const book = await api.get(req.params.id);
    res.render('books/edit', {book, error: null});
  } catch (err) {
    next(err);
  }
});

router.post('/:id', async (req, res, next) => {
  try {
    const {title, author} = req.body;
    await api.update(req.params.id, {title, author});
    res.redirect('/books?message=' + encodeURIComponent('Livre modifié avec succès'));
  } catch (err) {
    next(err);
  }
});

router.post('/:id/delete', async (req, res, next) => {
  try {
    await api.remove(req.params.id);
    res.redirect('/books?message=' + encodeURIComponent('Livre supprimé'));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
