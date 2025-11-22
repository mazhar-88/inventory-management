const connectionInstance = require("../../database/db");


const ProductGetById = (req, res) => {
    console.log("...", req.url.split("/")[2].split("?")[1].split("=")[1]);
    const productId = req.url?.split("/")[2]?.split("?")[1]?.split("=")[1];
    const QUERY = `select * from products where id=?`
    connectionInstance.query(QUERY, [productId], (error, result) => {
        if (error) {
            res.writeHead(500, { "content-type": "text/plain" });
            console.log("Error while get product by id", error);
            res.end("Error while get product by id", error)
        }
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ "status": 200, "data": result, "message": "Data Fetched Successfully" }))
    })
}

module.exports = ProductGetById;