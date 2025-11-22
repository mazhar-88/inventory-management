require("dotenv").config();
const httpProtocol = require('http');
const connectionInstance = require('../database/db');
const handleRoutes = require('../routes/Routes');
const PORT =  process.env.PORT;

const server = httpProtocol.createServer((req, res) => {
    handleRoutes(req, res);
});

connectionInstance.connect((error) => {
    if (error) {
        console.error("Database connection failed:", error);
        throw error;
    };
    console.log("Database connected successfully");
    server.listen(PORT, () => {
        console.log(`Server is listening ${PORT}`);
    });
});