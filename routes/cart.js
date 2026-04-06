const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const DATA_PATH = path.join(__dirname, '../data/carts.json');
const getCarts = () => JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
const saveCarts = (data) => fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));

router.get('/', (req, res) => {
    const sessionId = req.cookies.sessionId;
    const allCarts = getCarts();
    const userCart = allCarts[sessionId] || [];
    res.json(userCart);
});

router.post('/add', (req, res) => {
    let sessionId = req.cookies.sessionId;
    if (!sessionId) {
        sessionId = Math.random().toString(36).substring(7);
        res.cookie('sessionId', sessionId, { httpOnly: true });
    }

    const allCarts = getCarts();
    if (!allCarts[sessionId]) allCarts[sessionId] = [];
    allCarts[sessionId].push(req.body);
    saveCarts(allCarts);
    res.status(201).json({ message: "Item added to server-side JSON", cart: allCarts[sessionId] });
});

router.post('/clear', (req, res) => {
    const sessionId = req.cookies.sessionId;
    const allCarts = getCarts();
    delete allCarts[sessionId];
    saveCarts(allCarts);
    res.json({ message: "Cart cleared from server" });
});

module.exports = router;