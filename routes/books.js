const express = require('express');
const {books}= require('../data/books.json');
const {users}=require('../data/users.json');
const { userModel, bookModel } = require('../models');
const { getAllBooks, getSingleBookById, getAllIssuedBooks, addNewBook, updateBookById, deleteBookById} = require('../controllers/book-contoller');
const router= express.Router();

/**
 * Route : /books
 * Method : GET
 * Description : Get all the list of books in the system
 * Access : Public
 * Parameters : None
 */
// router.get('/', (req, res) => {
//     res.status(200).json({
//         success: true,
//         data: books
//     });
// });
router.get('/', getAllBooks);

/**
 * Route : /books/:id
 * Method : GET 
 * Description : Get a book by its ID
 * Access : Public
 * Parameters : id
 */
// router.get('/:id', (req, res) => {
//     const { id } = req.params;
//     const book = books.find((each) => each.id === id);
//     if (!book) {
//         return res.status(404).json({
//             success: false,
//             message: `Book not found for the ID ${id}`
//         });
//     }
//     res.status(200).json({
//         success: true,
//         data: book
//     });
// });
router.get('/:id', getSingleBookById);

/**
 * Route : /books
 * Method : POST
 * Description : Create/Add a new book
 * Access : Public
 * Parameters : None
 */
// router.post('/', (req, res) => {
//     const { id, name, author, genre, price, publisher } = req.body;
//     if (!id || !name || !author || !genre || !price || !publisher) {
//         return res.status(400).json({
//             success: false, 
//             message: "All fields are required"
//         });
//     }
//     const book = books.find((each) => each.id === id);
//     if (book) {
//         return res.status(409).json({
//             success: false,
//             message: `Book already exists with the ID ${id}`
//         });
//     }
//     books.push({id, name, author, genre, price, publisher});
//     res.status(201).json({
//         success: true,
//         message: "Book added successfully",
//         data: {id, name, author, genre, price, publisher}
//     });
// });
router.post('/',addNewBook);

/**
 * Route : /books/:id
 * Method : PUT
 * Description : Update details of a book by its ID
 * Access : Public
 * Parameters : id
 */
// router.put('/:id', (req, res) => {
//     const { id } = req.params;
//     const { data } = req.body;
//     // if(!data||Object.keys(data).length===0){
//     //     return res.status(400).json({
//     //         success: false,
//     //         message: "No data provided for update"
//     //     });
//     // }
//     const book = books.find((each) => each.id === id);
//     if (!book) {
//         return res.status(404).json({
//             success: false,
//             message: `Book not found for the ID ${id}`
//         });
//     }
//     const updatedBook=books.map((each)=>{
//         if(each.id===id){
//             return{ ...each,...data};
//         }
//         return each;
//     });
//     res.status(200).json({
//         success: true,
//         message: "Book details updated successfully",
//         data: updatedBook
//     });
// });
router.put('/:id', updateBookById);

/**
 * Route : /books/:id
 * Method : DELETE 
 * Description : Delete a book by its ID
 * Access : Public
 * Parameters : id
 */
// router.delete('/:id', (req, res) => {
//     const { id } = req.params;
//     const book = books.find((each) => each.id === id);
//     if (!book) {
//         return res.status(404).json({
//             success: false,
//             message: `Book not found for the ID ${id}`
//         });
//     }
//     const updatedBooks = books.filter((each) => each.id !== id);
//     res.status(200).json({
//         success: true,
//         message: "Book deleted successfully",
//         data: updatedBooks
//     });
// });
router.delete('/:id', deleteBookById);

/**
 * Route : /books/issued/for-users
 * Method : GET
 * Description : Get all issued books
 * Access : Public
 * Parameters : None
 */
router.get('/issued/for-users', getAllIssuedBooks);
module.exports= router;