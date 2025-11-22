const url = require("url");
const connectionInstance = require("../../database/db");
const authenticateUser = require("../../middleware/authenticateUser");

const GetData = (req, res) => {
    authenticateUser(req, res, () => {
        const countarr = [];
        const queryarr = [];

        let paginationquery = `select count(*) as totalcount from products where user_id=?`;
        let QUERY = `select products.*,product_category.name as category_name from products left join
            product_category on products.category_id=product_category.id
            `;

        const user_id = req.user_id;
        const parsedURL = url.parse(req.url, true);
        const queryParams = parsedURL.query;
        const name = queryParams.name || null;
        const id = queryParams.category_id || null;
        const currentPage = Number(queryParams.currentPage || 1);
        const recordperpage = Number(queryParams.recordperpage || 10);
        const offset = (currentPage - 1) * recordperpage;

        if (name) {
            let cleanName = name;
            if (cleanName && cleanName.includes("?")) {
                cleanName = cleanName.split("?")[0]; // only take actual name
            }
            QUERY += ` where products.name like ? and user_id=? order by products.id desc limit ? OFFSET ?`
            queryarr.push(`%${cleanName}%`);
            queryarr.push(user_id, recordperpage, offset);
        } else if (id) {
            let cleanId = id;
            if (cleanId && cleanId.includes("?")) {
                cleanId = cleanId.split("?")[0];
            }
            QUERY += ` where products.category_id like ? and user_id=? order by products.id desc limit ? OFFSET ? `
            queryarr.push(`%${cleanId}%`);
            queryarr.push(user_id, recordperpage, offset);
        } else {
            QUERY += ` where user_id=? order by products.id desc limit ? OFFSET ?`;
            queryarr.push(user_id, recordperpage, offset);
        };

        countarr.push(user_id)
        connectionInstance.query(paginationquery, [countarr], (err, result) => {
            if (err) {
                res.writeHead(500, { "content-type": "text/plain" });
                console.log("error", err);
            }
            const totalcount = result[0].totalcount;
            connectionInstance.query(QUERY, queryarr, (error, result) => {
                if (error) {
                    res.writeHead(500, { "content-type": "text/plain" });
                    res.end("Error while getting data", error);
                }
                res.writeHead(200, { "content-type": "application/json" });
                res.end(JSON.stringify({
                    "status": 200,
                    "message": "Data Feteched Successfully",
                    "data": result,
                    "totalRows": totalcount,
                }));
            });
        })
    });
}

module.exports = GetData;