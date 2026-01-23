import mongoose from "mongoose";

// const connectURI =
//   "mongodb+srv://zulaa1104_db_user:Akiru1104@cluster0.cfky4pt.mongodb.net/";

const connectToMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_CONNECTION_STRING as string);
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

export default connectToMongoDB;
