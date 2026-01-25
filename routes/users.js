const express = require('express');
const { users } = require('../data/users.json');
const router= express.Router();
const { getAllUsers, getSingleUserById, createUser, updateUserById, deleteUserById, getSubscriptionDetailsById } = require('../controllers/user-controller');   
/**
 * Route : /users
 * Method : GET
 * Description : Get all the list of users in the system
 * Access : Public
 * Parameters : None
 */
// router.get('/', (req, res) => {
//     res.status(200).json({
//         success: true,
//         data: users
//     });
// });
router.get('/', getAllUsers);

/**
 * Route : /users/:id
 * Method : GET
 * Description : Get a user by their ID
 * Access : Public
 * Parameters : id
 */
// router.get('/:id', (req, res) => {
//     const { id } = req.params;
//     const user = users.find((each) => each.id === id);
//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message: `User not found for the ID ${id}`
//         });
//     }
//     res.status(200).json({
//         success: true,
//         data: user
//     });
// });
router.get('/:id', getSingleUserById);

/**
 * Route : /users
 * Method : POST
 * Description : Create/Register a new user
 * Access : Public
 * Parameters : None
 */
// router.post('/', (req, res) => {
//     const { id, name, surname, email, subscriptionType, subscriptionDate } = req.body;
//     if (!id || !name || !surname || !email || !subscriptionType || !subscriptionDate) {
//         return res.status(400).json({
//             success: false, 
//             message: "All fields are required"
//         });
//     }
//     const user = users.find((each) => each.id === id);
//     if (user) {
//         return res.status(409).json({
//             success: false,
//             message: `User already exists with the ID ${id}`
//         });
//     }
//     users.push({ id, name, surname, email, subscriptionType, subscriptionDate });
//     res.status(201).json({
//         success: true,
//         message: "User created successfully"
//     });
// });
router.post('/', createUser);

/**
 * Route : /users/:id
 * Method : PUT
 * Description : Update a user by their ID
 * Access : Public
 * Parameters : id
 */
// router.put('/:id', (req, res) => {
//     const { id } = req.params;
//     const {data} = req.body;
//     const user = users.find((each) => each.id === id);
//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message: `User not found for the ID ${id}`
//         });
//     }
//     // Object.assign(user, data);
//     const updatedUsers = users.map((each) => each.id === id ? {...each, ...data} : each);
//     res.status(200).json({
//         success: true,
//         data: updatedUsers,
//         message: "User updated successfully"
//     });
// });
router.put('/:id',updateUserById);

/**
 * Route : /users/:id
 * Method : DELETE 
 * Description : Delete a user by their ID
 * Access : Public
 * Parameters : id 
 */
// router.delete('/:id', (req, res) => {
//     const { id } = req.params;
//     const user = users.find((each) => each.id === id);
//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message: `User not found for the ID ${id}`
//         });
//     }
//     //1st Approach
//     const updatedUsers = users.filter((each) => each.id !== id);
//     //2nd Approach
//     // const index = users.indexOf(user);
//     // users.splice(index, 1);
//     // const updatedUsers = users;
//     res.status(200).json({
//         success: true,
//         data: updatedUsers,
//         message: "User deleted successfully"
//     });
// });
router.delete('/:id', deleteUserById);

/**
 * Route : /users/subscription-details/:id
 * Method : GET
 * Description : Get subscription details of a user by their ID
 * Access : Public
 * Parameters : id
 */
// router.get('/subscription-details/:id', (req, res) => {
//     const { id } = req.params;
//     const user = users.find((each) => each.id === id);
//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message: `User not found for the ID ${id}`
//         });
//     }
//     const currentDate = new Date();
//     let returnDate = null;
//     if (user.issuedBook) {
//         const issueDate = new Date(user.issuedBook.issuedDate);
//         returnDate = new Date(issueDate.setDate(issueDate.getDate() + 14));
//     }
//     const subscriptionDate = new Date(user.subscriptionDate);
//     let subscriptionValidity = 0;
//     switch (user.subscriptionType) {
//         case 'Basic':
//             subscriptionValidity = 90;
//             break;
//         case 'Standard':
//             subscriptionValidity = 180;
//             break;  
//         case 'Premium':
//             subscriptionValidity = 365;
//             break;
//         default:
//             subscriptionValidity = 0;
//     }
//     let penalty = 0;
//     const expiryDate = new Date(subscriptionDate.setDate(subscriptionDate.getDate() + subscriptionValidity));
//     let isSubscriptionExpired = false;
//     if (currentDate > expiryDate && currentDate > returnDate) {
//         isSubscriptionExpired = true;
//         penalty = 200;
//     }
//     else if (currentDate > returnDate) {
//         penalty = 100;
//     }
//     else{
//         isSubscriptionExpired = false;
//     }
//     res.status(200).json({
//         success: true,
//         data: {
//             ...user,
//             subscriptionExpiryDate: expiryDate.toISOString().split('T')[0],
//             isSubscriptionExpired,
//             penalty
//         }
//     });
// });
router.get('/subscription-details/:id', getSubscriptionDetailsById);

module.exports= router;