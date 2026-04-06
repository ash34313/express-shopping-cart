const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const DATA_PATH = path.join(__dirname, '../data/carts.json');

router.get('/', (req, res) => {
    try {
        const allCarts = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
        res.json({
            total_active_carts: Object.keys(allCarts).length,
            carts: allCarts
        });
    } catch (err) {
        res.status(500).json({ error: "Could not read database" });
    }
});

module.exports = router;