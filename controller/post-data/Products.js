const connectionInstance = require("../../database/db");
const authenticateUser = require("../../middleware/authenticateUser");

const PostUsers = (req, res) => {
    authenticateUser(req,res,()=>{
            const user_id = req.user_id;;
    
            let requestbody = "";
            req.on("data", (buffer) => {
                requestbody += buffer.toString();
            });
    
            let obj;
            req.on("end", () => {
                obj = JSON.parse(requestbody);
                console.log("obj", obj);
    
                const QUERY = `insert into products (name,price,quantity,user_id,category_id) values (?,?,?,?,?)`;
                connectionInstance.query(QUERY, [obj.name, obj.price, obj.qty, user_id, obj.category], (error) => {
                    if (error) {
                        res.writeHead(500, { "content-type": "text/plain" });
                        res.end("Error while posting data", error);
                    }
                    res.writeHead(201, { "content-type": "application/json" });
                    res.end("Data inserted successfully");
                });
            });
    })

}

module.exports = PostUsers;