const { Author, Book } = require('../../models');

exports.createAuthor = async (req, res) => {
  try {
    const data = await Author.create(req.body);
    res.json(data);
  } catch (err) {
    res.json(err);
  }
};

exports.getAuthors = async (req, res) => {
  try {
    const data = await Author.findAll({
      include: [{ model: Book, as: 'books' }]
    });
    res.json(data);
  } catch (err) {
    res.json(err);
  }
};

exports.getAuthor = async (req, res) => {
  try {
    const data = await Author.findByPk(req.params.id, {
      include: [{ model: Book, as: 'books' }]
    });
    res.json(data);
  } catch (err) {
    res.json(err);
  }
};

exports.updateAuthor = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id);
    if (!author) return res.json({ message: "not found" });

    await author.update(req.body);
    res.json(author);
  } catch (err) {
    res.json(err);
  }
};

exports.deleteAuthor = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id);
    if (!author) return res.json({ message: "not found" });

    await author.destroy();
    res.json({ message: "deleted" });
  } catch (err) {
    res.json(err);
  }
};