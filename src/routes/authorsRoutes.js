const express = require('express');
const authorsService = require('../services/authorsService');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const authors = await authorsService.getAllAuthors();
    res.json(authors);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const author = await authorsService.getAuthorById(req.params.id);
    res.json(author);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const created = await authorsService.createAuthor(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const updated = await authorsService.updateAuthor(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await authorsService.deleteAuthor(req.params.id);
    res.json({ message: 'Autor eliminado correctamente.', author: deleted });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
