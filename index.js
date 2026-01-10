const express = require('express');
const app = express();
const { users } = require('./data/users.json');
const booksRouter = require('./routes/books');
const usersRouter = require('./routes/users');
const PORT = 3000;

app.use(express.json());
app.get('/', (req, res) => {
    res.status(200).json({ message: "Home Page :-)" });
});

app.use('/users', usersRouter);
app.use('/books', booksRouter);


// app.all('*', (req, res) => {
//     res.status(404).json({
//         success: false,
//         message: "Route not found"
//     });
// });
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});