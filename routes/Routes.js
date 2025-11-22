const fs = require("fs");
const path = require("path");
const url = require("url");
const PostUsers = require('../controller/post-data/Products');
const GetData = require('../controller/get-data/Products');
const EditUser = require('../controller/update-data/Products');
const DeleteRecord = require('../controller/delete-data/Products');
const handleLogin = require('../controller/post-data/Login');
const handleSignup = require('../controller/post-data/Signup');
const handleLogout = require('../controller/post-data/Logout');
const ProductGetById = require("../controller/get-data/ProductById");
const HandleCategories = require("../controller/get-data/Categories");


const handleRoutes = (req, res) => {
    const parseurl = url.parse(req.url, true);
    const pathname = parseurl.pathname;
    console.log("pathname", pathname)
    if (pathname === '/' && req.method === 'GET') {
        const filePath = path.join(__dirname, '..', 'public', 'login.html');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
                console.error(err);
                return;
            }
            res.writeHead(200, { "content-type": "text/html" });
            res.end(data);
        });
    } else if (pathname === '/signup' && req.method === 'GET') {
        const filePath = path.join(__dirname, '..', 'public', 'signup.html');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
                console.error(err);
                return;
            }
            res.writeHead(200, { "content-type": "text/html" });
            res.end(data);
        });
    }
    else if (pathname == "/post-data/signup" && req.method == "POST") {
        handleSignup(req, res);
    } else if (pathname == "/post-data/logout" && req.method == "POST") {
        handleLogout(req, res);
    }
    else if (pathname == "/post-data/login" && req.method == "POST") {
        handleLogin(req, res);
    } else if (pathname === '/inventory-dashboard' && req.method === 'GET') {
        console.log("3,2",req?.session?.user?.id)
        const filePath = path.join(__dirname, '..', 'public', 'manage-products.html');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
                console.error(err);
                return;
            }
            res.writeHead(200, { "content-type": "text/html" });
            res.end(data);
        });
    }
    else if (pathname == "/post-data/products" && req.method == "POST") {
        PostUsers(req, res);
    } else if (pathname == "/get-data/products" && req.method == "GET") {
        GetData(req, res);
    } else if (pathname == "/get-data/product" && req.method == "GET") {
        ProductGetById(req, res);
    } else if (req.method == "PUT") {
        EditUser(req, res);
    } else if (req.method == "DELETE") {
        DeleteRecord(req, res);
    } else if (pathname == "/get-data/category" && req.method == "GET") {
        HandleCategories(req,res);
    } else {
        res.writeHead(404, { "content-type": "text/plain" });
        res.end("Request Not Found!");
    }
}

module.exports = handleRoutes;