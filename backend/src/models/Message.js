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
  htmlBody: {
    type: String,
    default: ""
  },
  rawSource: {
    type: String,
    default: ""
  },
  blockedTrackers: {
    type: Number,
    default: 0
  },
  externalId: String,
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 86400
  }
});

messageSchema.index({ to: 1, externalId: 1 });

export default mongoose.model("Message", messageSchema);
