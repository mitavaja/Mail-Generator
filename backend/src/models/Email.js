import mongoose from "mongoose";

const emailSchema = new mongoose.Schema({
  address: {
    type: String,
    required: true,
    index: true
  },
  accessToken: {
    type: String,
    required: true,
    index: true
  },
  provider: {
    type: String,
    default: "maildrop"
  },
  providerToken: {
    type: String,
    default: ""
  },
  deletedExternalIds: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 86400
  }
});

export default mongoose.model("Email", emailSchema);
