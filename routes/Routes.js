const express = require('express');
const Router = express.Router();
const Login = require('../controllers/Login.js')
Router.get('/login', Login);

module.exports = Router;