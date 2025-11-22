const connectionInstance = require("../../database/db");

const DeleteRecord = (req, res) => {
    const updatedurl = req.url.split("/")[2]?.split("?")[1]?.split("=")[1];

    const QUERY = `delete from products where id=?`
    connectionInstance.query(QUERY, [updatedurl], (error) => {
        if (error) {
            res.writeHead(500, { "content-type": "text/plain" });
            res.end("Error while delete data", error);
        }
        res.writeHead(200,{"content-type":"application/json"});
        res.end(JSON.stringify({"status":200,"message":"Record deleted successfully."}))
    })
}

module.exports = DeleteRecord;