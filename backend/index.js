const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config({
  path: "./config/config.env",
});
const PORT = process.env.PORT;
const CustomErrorHandler = require("./middleware/errors/CustomErrorHandler");
const path = require("path");
app.use(express.json());
app.use(express.static("public"));
const cors = require("cors");
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    credentials: true,
  })
);

// 'public' klasörünü statik dosya olarak tanımlıyoruz
app.use("/public", express.static(path.join(__dirname, "public")));
//routers middleware
app.use(require("./src/routes/AuthRoutes"));
app.use(require("./src/routes/ProductAdsRoutes"));
app.use(require("./src/routes/UsersRoutes"));
app.use(require("./src/routes/ApplyFormsRoutes"));
//static files

//error handler
app.use(CustomErrorHandler);
// app.use(express.static(path.join(__dirname, "public")));
app.listen(PORT, () => {
  console.log(`"server  ${PORT} , ${process.env.NODE_ENV} portunda çalıştı"`);
});
