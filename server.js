const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.urlencoded());
app.use(cookieParser);
app.use(express.json());

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server is running on port : ${PORT}`));
