//setup express server

import express from "express";
import connectTODB from "./config/db.js";
import routerIndex from "./routes/index.js";
import urlRouter from "./routes/url.js";

const app = express();
const PORT = 3000;

//connect to db
connectTODB();

//accept data, when i make the post req to create the url
app.use(express.json({ extended: false })); //accept json data into my api

//define the routes
app.use("/", routerIndex);
app.use("/api/url", urlRouter);

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
