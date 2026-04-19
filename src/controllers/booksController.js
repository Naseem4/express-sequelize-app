const { Book, Author } = require('../../models');

exports.createBook = async (req, res) => {
  try {
    const data = await Book.create(req.body);
    res.json(data);
  } catch (err) {
    res.json(err);
  }
};

exports.getBooks = async (req, res) => {
  try {
    const data = await Book.findAll({
      include: [{ model: Author, as: 'author' }]
    });
    res.json(data);
  } catch (err) {
    res.json(err);
  }
};

exports.getBook = async (req, res) => {
  try {
    const data = await Book.findByPk(req.params.id, {
      include: [{ model: Author, as: 'author' }]
    });
    res.json(data);
  } catch (err) {
    res.json(err);
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.json({ message: "not found" });

    await book.update(req.body);
    res.json(book);
  } catch (err) {
    res.json(err);
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.json({ message: "not found" });

    await book.destroy();
    res.json({ message: "deleted" });
  } catch (err) {
    res.json(err);
  }
};