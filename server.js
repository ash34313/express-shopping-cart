const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const cartRouter = require('./routes/cart');
const adminRouter = require('./routes/admin');
const app = express();
const PORT = 3000;

app.use(express.json()); 
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/cart', cartRouter);
app.use('/admin', adminRouter);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});