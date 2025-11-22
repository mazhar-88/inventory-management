const connectionInstance = require("../../database/db");

const HandleCategories = (req, res) => {
    const QUERY = `select * from product_category`;
    connectionInstance.query(QUERY,(error,result)=>{
        if(error){
            res.writeHead(500,{"content-type":"text/plain"});
            console.log("Error while getting error",error);
            res.end(JSON.stringify({"status":500,"message":"Error while getting error"}));
        }
        res.writeHead(200,{"content-type":"application/json"});
        res.end(JSON.stringify({"status":200,"message":"Data feteched successfully","data":result}));
    })
}

module.exports = HandleCategories;