const express = require("express");
const router = express.Router();
const db = require("../config/db.js");

router.get('/products.json', async(req, res) => {
    const page = parseInt(req.query.page);
    const query = req.query.query || '';
    const limit = 3;
    const offset = (page - 1) * limit;

    try {
        const [row] = await db.query(`SELECT * FROM users LIMIT ? OFFSET ?`, [limit, offset]);
        const [total] = await db.query(`SELECT count(*) FROM users`);
        const totalPages = Math.ceil(total / limit) || 1;

        const baseUrl = `${req.protocol}://${req.get("host")}${req.path}`;
        const searchQuery = query ? `&query=${query}` : '';
        console.log(baseUrl);
        const nextPage = page < totalPages ? `${baseUrl}?page=${page + 1}${searchQuery}` : null;
        const prevPage = page > 1 ? `${baseUrl}?page=${page - 1}${searchQuery}` : null;
        
        return res.json({
            data: row,
            pagination: {
                current_page: page,
                total_pages: totalPages,
                per_page: limit,
                next_page_url: nextPage,
                prev_page_url: prevPage
            }
        });
    } catch (err) {
        console.error(err);
    }
});

module.exports = router;