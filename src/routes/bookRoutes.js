const express = require('express');
const router = express.Router();
const book = require('../controllers/booksController');

router.post('/', book.createBook);
router.get('/', book.getBooks);
router.get('/:id', book.getBook);
router.put('/:id', book.updateBook);
router.delete('/:id', book.deleteBook);

module.exports = router;