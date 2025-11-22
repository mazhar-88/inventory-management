const connectionInstance = require("../../database/db.js");

const handleLogout = (req, res) => {
    const cookies = req.headers.cookie || "";
    const sessionCookie = cookies.split(';').find(c => c.trim().startsWith("sessionId="));
    
    if (sessionCookie) {
        const sessionId = sessionCookie.split("=")[1];

        const deleteQuery = `DELETE FROM sessions WHERE sessionId = ?`;
        connectionInstance.query(deleteQuery, [sessionId], (err) => {
            if (err) console.log("Error deleting session:", err);
        });
    }
    res.writeHead(200, {
        "Content-Type": "application/json",
        "Set-Cookie": `sessionId=; HttpOnly; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT`
    });

    res.end(JSON.stringify({ message: "Logout successful" }));
};

module.exports = handleLogout;
