const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync");
const ExpressError = require("./utils/ExpressError");


const listingRoutes = require("./routes/listing.js");
const reviewRoutes = require("./routes/review.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/NextStay";

main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

app.get(
  "/",
  wrapAsync(async (req, res) => {
    res.send("Hi I m groot!");
  }),
);

app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);

app.all(
  /.*/,
  wrapAsync(async (req, res, next) => {
    next(new ExpressError("Page Not Found", 404));
  }),
);

app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).render("error.ejs", { message, statusCode });
});

app.listen(8080, () => {
  console.log("server is listening to port 8080");
});
