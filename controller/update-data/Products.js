const connectionInstance = require("../../database/db");

const EditUser = (req, res) => {
    const updatedurl = req.url.split("/")[2].split("?")[1].split("=")[1];

    let bodydata = "";
    req.on("data", (buffer) => {
        bodydata += buffer.toString();
    });

    let obj;
    req.on("end", () => {
        obj = JSON.parse(bodydata);
        const QUERY = `update products set name=?, price=?, quantity=?,category_id=? where id=?`;
        connectionInstance.query(QUERY, [obj.name, obj.price, obj.qty, obj.category, updatedurl], (error) => {
            if (error) {
                res.writeHead(500, { "content-type": "text/plain" });
                res.end("Error while updating data", error);
            }
            res.writeHead(200, { "content-type": "aplication/json" });
            res.end("Data updated successfully");
        })
    })

};

module.exports = EditUser;