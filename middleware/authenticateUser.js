const connectionInstance = require("../database/db");

const authenticateUser = (req, res, callback) => {
    const cookies = req.headers.cookie;
    if (!cookies) {
        res.writeHead(401, { "content-type": "text/plain" });
        return res.end("Unauthorized – no cookies");
    }

    const sessionId = cookies.split("=")[1];
    const QUERY = `SELECT user_id FROM sessions WHERE sessionId=?`;
    connectionInstance.query(QUERY, [sessionId], (error, result) => {
        if (error) {
            res.writeHead(500, { "content-type": "text/plain" });
            return res.end("Database error");
        }

        if (result.length === 0) {
            res.writeHead(401, { "content-type": "text/plain" });
            return res.end("Invalid session");
        }

        
        req.user_id = result[0].user_id;
        callback();
    });
};

module.exports = authenticateUser;
