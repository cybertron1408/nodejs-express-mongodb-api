const express = require("express");
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require("cookie-parser")
const app = express();
const mongoose = require('mongoose');

const authRouter = require('./routers/authRouter');

const postsRouter = require('./routers/postsRouter');
app.use(cors())
app.use(helmet())
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Database Connected");
    }).catch((error) => {
        console.log(error);

    })

app.use('/api/auth', authRouter);
app.use('/api/posts', postsRouter);
app.get('/', (req, res) => {
    res.json({ message: "Hello from the server" });
})
app.listen(process.env.PORT, () => {
    console.log('listening...');
});