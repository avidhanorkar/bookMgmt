const router = require("express").Router();
const { getBook, addBook, updateBook, deleteBook, getBookById } = require("../controllers/controller");

router.get("/", getBook);
router.get("/:id", getBookById);
router.post("/", addBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

module.exports = router;