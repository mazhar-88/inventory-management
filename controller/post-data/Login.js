const connectionInstance = require("../../database/db");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const querystring = require("querystring");

const handleLogin = (req, res) => {
    let body = "";
    req.on("data", (chunk) => {
        body += chunk.toString();
    });

    let obj;
    req.on("end", () => {
        obj = querystring.parse(body);
        console.log("obj", obj);
        const QUERY = `select * from users where username=?`;
        connectionInstance.query(QUERY, [obj.username], (error, result) => {
            if (error) {
                res.writeHead(500, { "content-type": "text/plain" });
                console.log("Login Error", error);
                throw error;
            }
            const pass = result[0]?.password;
            console.log("pass",pass)
            bcrypt.compare(obj.password, pass, (error, ismatch) => {
                console.log("ismatch", ismatch);
                if (ismatch) {
                    const user_id = result[0].id;
                    const sessionId = crypto.randomBytes(16).toString('hex');
                    const QUERY = `insert into sessions (sessionId,user_id) values (?,?)`;
                    connectionInstance.query(QUERY, [sessionId, user_id], (error, result) => {
                        if(error){
                            res.writeHead(500,{"content-type":"text/plain"});
                            console.log("error while inserting session id",error);
                            console,end(error)
                        }
                        res.writeHead(302, {
                            "Location": "/inventory-dashboard",
                            "Content-Type": "application/json",
                            "Set-Cookie": `sessionId=${sessionId}; HttpOnly; Path=/`
                        });
                        res.end(JSON.stringify({ message: "Login successful!" }));
                    })
                }
            })
        });
    });
}

module.exports = handleLogin;