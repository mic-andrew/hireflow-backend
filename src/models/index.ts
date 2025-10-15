import mongoose from "mongoose";
import userSchema from "./userModel";

const UserModel = mongoose.model("User", userSchema);

export { UserModel };
