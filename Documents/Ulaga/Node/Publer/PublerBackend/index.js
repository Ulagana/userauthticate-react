const express = require("express");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const cors = require("cors");
const { readdirSync } = require("fs");
const app = express();
const mongoose = require('mongoose');
const { DB_URI, PORT } = require('./config/constants');
const scheduler = require("./v1/scheduler/Scheduler")

app.use(cors());
app.use('/uploads', express.static('uploads'));

app.use(bodyParser.json({ limit: "1000mb" }));
var jsonParser = bodyParser.json();
var urlencodedParser = bodyParser.urlencoded({ extended: true });
app.use(jsonParser);
app.use(urlencodedParser);
app.use(morgan("dev"));

readdirSync("./v1/routes").map((r) =>
    app.use("/api", require("./v1/routes/" + r))
);

mongoose.connect(DB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

scheduler()

const port = process.env.PORT || 2000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
