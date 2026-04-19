const express = require('express');
const router = express.Router();
const author = require('../controllers/authorsController');

router.post('/', author.createAuthor);
router.get('/', author.getAuthors);
router.get('/:id', author.getAuthor);
router.put('/:id', author.updateAuthor);
router.delete('/:id', author.deleteAuthor);

module.exports = router;