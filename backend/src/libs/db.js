import mongoose from "mongoose"
export const connectDB =async()=> {
  try {
      await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING)
      console.log("Connect database success!")
  } catch (error) {
    console.log("Connect database error!",error)
    process.exit(1)
  }
}