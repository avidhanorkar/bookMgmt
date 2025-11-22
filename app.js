const express = require("express");
const connectDB = require("./utils/db");
const dotenv = require("dotenv");
dotenv.config();
const router = require("./routers/router")
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json())
app.use(router);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

connectDB();
