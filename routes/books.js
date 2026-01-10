const express = require('express');
const {books}= require('../data/books.json');
const {users}=require('../data/users.json');
const router= express.Router();

/**
 * Route : /books
 * Method : GET
 * Description : Get all the list of books in the system
 * Access : Public
 * Parameters : None
 */
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        data: books
    });
});

/**
 * Route : /books/:id
 * Method : GET 
 * Description : Get a book by its ID
 * Access : Public
 * Parameters : id
 */
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const book = books.find((each) => each.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for the ID ${id}`
        });
    }
    res.status(200).json({
        success: true,
        data: book
    });
});

/**
 * Route : /books
 * Method : POST
 * Description : Create/Add a new book
 * Access : Public
 * Parameters : None
 */
router.post('/', (req, res) => {
    const { id, name, author, genre, price, publisher } = req.body;
    if (!id || !name || !author || !genre || !price || !publisher) {
        return res.status(400).json({
            success: false, 
            message: "All fields are required"
        });
    }
    const book = books.find((each) => each.id === id);
    if (book) {
        return res.status(409).json({
            success: false,
            message: `Book already exists with the ID ${id}`
        });
    }
    books.push({id, name, author, genre, price, publisher});
    res.status(201).json({
        success: true,
        message: "Book added successfully",
        data: {id, name, author, genre, price, publisher}
    });
});

/**
 * Route : /books/:id
 * Method : PUT
 * Description : Update details of a book by its ID
 * Access : Public
 * Parameters : id
 */
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { data } = req.body;
    // if(!data||Object.keys(data).length===0){
    //     return res.status(400).json({
    //         success: false,
    //         message: "No data provided for update"
    //     });
    // }
    const book = books.find((each) => each.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for the ID ${id}`
        });
    }
    const updatedBook=books.map((each)=>{
        if(each.id===id){
            return{ ...each,...data};
        }
        return each;
    });
    res.status(200).json({
        success: true,
        message: "Book details updated successfully",
        data: updatedBook
    });
});

/**
 * Route : /books/:id
 * Method : DELETE 
 * Description : Delete a book by its ID
 * Access : Public
 * Parameters : id
 */
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const book = books.find((each) => each.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for the ID ${id}`
        });
    }
    const updatedBooks = books.filter((each) => each.id !== id);
    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: updatedBooks
    });
});

/**
 * Route : /books/issued/for-users
 * Method : GET
 * Description : Get all issued books
 * Access : Public
 * Parameters : None
 */
router.get('/issued/for-users', (req, res) => {
    // const issuedBooks = users.filter((each) => each.issued===true);
    const usersWithIssuedBooks = users.filter((each) => {
        if (each.issuedBook) {
            return each;
        }
    });
    const issuedBooks = [];
    usersWithIssuedBooks.forEach((user) => {
        const book = books.find((each) => each.id === user.issuedBook);
        book.issuedBy = user.name;
        book.issuedDate = user.issuedDate;
        book.returnDate = user.returnDate;
        issuedBooks.push(book);

    });
    if(!issuedBooks===0){
        return res.status(404).json({
            success: false,
            message: "No books are issued"
        });
    }   
    res.status(200).json({
        success: true,
        data: issuedBooks
    });
});
module.exports= router;