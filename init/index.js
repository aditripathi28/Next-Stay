const mongoose = require("mongoose");
const data = require("./data.js");
const Listing = require("../models/lsiting.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/NextStay";

main()
  .then(async () => {
    console.log("connected to db");
    await initDB();
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  await Listing.insertMany(data.data);
  console.log("data was initialized");
};

