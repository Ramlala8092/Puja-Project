import mongoose from "mongoose";

const userFavoriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    puja: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Puja",
      required: true,
      index: true,
    },
  },
  { timestamps: true },
);

userFavoriteSchema.index({ user: 1, puja: 1 }, { unique: true });

export const UserFavorite = mongoose.model("UserFavorite", userFavoriteSchema);
export default UserFavorite;
