import mongoose from "mongoose";

const connectDB = async () => {
  mongoose
    .connect(process.env.DB_URI as unknown as string)
    .then(() => {
      console.log("Connected to  DB successfully");
    })
    .catch((err) => console.log("Error connecting to DB", err));
};

export default connectDB;
