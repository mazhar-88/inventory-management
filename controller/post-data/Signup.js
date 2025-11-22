const bcrypt = require("bcrypt");
const connectionInstance = require("../../database/db.js");
const querystring = require("querystring");

const handleSignup = (req, res) => {
    
    let body = "";
    req.on("data", (chunk) => {
        body += chunk.toString();
    });
    const saltround = 10;
    let obj;
    req.on("end", () => {
        console.log("body",body)
        obj = querystring.parse(body);
        console.log("obj", obj);
        bcrypt.hash(obj.password, saltround, (err, hash) => {
            if (err) {
                console.error("Hashing error:", err);
                res.writeHead(500, { "content-type": "text/plain" });
                res.end("Internal Server Error during signup");
                return;
            }
            const QUERY = `insert into users (username,email,cell,password) values (?,?,?,?)`;
            connectionInstance.query(QUERY, [obj.username, obj.email, obj.cell, hash], (error, result) => {
                if (error) {
                    res.writeHead(500, { "content-type": "text/plain" });
                    console.log("Login Error", error);
                    throw error;
                }
                res.writeHead(200, { "content-type": "application/json" });
                res.end("User Sign up in successfully");
            });
        });
    });
}

module.exports = handleSignup;