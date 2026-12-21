import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  to: {
    type: String,
    required: true,
    index: true
  },
  from: String,
  subject: String,
  body: String,
  externalId: String,
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 86400
  }
});

messageSchema.index({ to: 1, externalId: 1 });

export default mongoose.model("Message", messageSchema);
