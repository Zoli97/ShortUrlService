//connect to db

import mongoose from "mongoose";
import config from "config";

const db = config.get("mongoURI"); //grab the variable

//function to connect
const connectTODB = async () => {
  try {
    await mongoose.connect(db);
    console.log("MongoDB connected..."); // once i connect
  } catch (error) {
    console.error(error.message);
    process.exit(1); //exit with failure
  }
};

export default connectTODB;
