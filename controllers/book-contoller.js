const {BookModel,UserModel}= require("../models");
const IssuedBook=require("../dtos/book-dto");

// const getAllBooks = ()=>{
// }

// const getSingleBookById = ()=>{
// }

// module.exports={
//     getAllBooks,
//     getSingleBookById
// }   

// router.get('/', (req, res) => {
//     res.status(200).json({
//         success: true,
//         data: books
//     });
// });
exports.getAllBooks = async(req,res) => {
    const books= await BookModel.find();
    if(books.length===0){
        return res.status.json({
            success: false,
            message: "No books found"
        });
    }
    res.status(200).json({
        success: true,
        data: books
    });
}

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
exports.getSingleBookById = async(req,res) => {
    const { id } = req.params;
    const book = await BookModel.findById(id);
    if(!book){
        return res.status(404).json({
            success: false,
            message: `Book not found for the ID ${id}`
        });
    }
    res.status(200).json({
        success: true,
        data: book
    });
}

// router.get('/issued/for-users', (req, res) => {
//     // const issuedBooks = users.filter((each) => each.issued===true);
//     const usersWithIssuedBooks = users.filter((each) => {
//         if (each.issuedBook) {
//             return each;
//         }
//     });
//     const issuedBooks = [];
//     usersWithIssuedBooks.forEach((user) => {
//         const book = books.find((each) => each.id === user.issuedBook);
//         book.issuedBy = user.name;
//         book.issuedDate = user.issuedDate;
//         book.returnDate = user.returnDate;
//         issuedBooks.push(book);

//     });
//     if(!issuedBooks===0){
//         return res.status(404).json({
//             success: false,
//             message: "No books are issued"
//         });
//     }   
//     res.status(200).json({
//         success: true,
//         data: issuedBooks
//     });
// });
exports.getAllIssuedBooks = async(req,res) => {
    const users = await UserModel.find({ 
        issuedBook: { $exists: true } 
    }).populate('issuedBook');
    const issuedBooks = users.map((each) => {
        return new IssuedBook(each);
    });
    if(issuedBooks.length===0){
        return res.status(404).json({
            success: false,
            message: "No issued books found"
        });
    }
    res.status(200).json({
        success: true,
        data: issuedBooks
    });
}

//router.post('/', (req, res) => {
    // const { id, name, author, genre, price, publisher } = req.body;
    // if (!id || !name || !author || !genre || !price || !publisher) {
    //     return res.status(400).json({
    //         success: false, 
    //         message: "All fields are required"
    //     });
    // }
    // const book = books.find((each) => each.id === id);
    // if (book) {
    //     return res.status(409).json({
    //         success: false,
    //         message: `Book already exists with the ID ${id}`
    //     });
    // }
//     books.push({id, name, author, genre, price, publisher});
//     res.status(201).json({
//         success: true,
//         message: "Book added successfully",
//         data: {id, name, author, genre, price, publisher}
//     });
// });
exports.addNewBook = async(req,res) => {
    const {data}= req.body;
    if(!data || Object.keys(data).length===0){
        return res.status(400).json({
            success: false,
            message: "No data provided to add a book"
        });
    }
    await BookModel.create(data);
    const allBooks=await BookModel.find();
    res.status(201).json({
        success: true,
        message: "Book added successfully",
        data: allBooks
    });
}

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
exports.updateBookById = async(req,res) => {
    const { id } = req.params;
    const { data } = req.body;
    if(!data || Object.keys(data).length===0){
        return res.status(400).json({
            success: false,
            message: "No data provided to update the book"
        });
    }
    // const book = await BookModel.findById(id);
    // if(!book){
    //     return res.status(404).json({
    //         success: false,
    //         message: `Book not found for the ID ${id}`
    //     });
    // }
    // Object.assign(book, data);
    // await book.save();
    // res.status(200).json({
    //     success: true,
    //     message: "Book details updated successfully",
    //     data: book
    // });
    const updatedBook= await BookModel.findByIdAndUpdate(
        {_id:id},
        data,
        {new:true}
    );  
    if(!updatedBook){
        return res.status(404).json({
            success: false,
            message: `Book not found for the ID ${id}`
        });
    }
    res.status(200).json({
        success: true,
        message: "Book details updated successfully",
        data: updatedBook
    });
}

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
exports.deleteBookById = async(req,res) => {
    const { id } = req.params;
    const book = await BookModel.findById(id);
    if(!book){
        return res.status(404).json({
            success: false,
            message: `Book not found for the ID ${id}`
        });
    }
    await BookModel.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
    });
}