const mongoose = require("mongoose");

const emailLogSchema = new mongoose.Schema(
  {
    subject: String,
    body: String,
    recipients: [String],
    status: String,
    errorMessage: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("EmailLog", emailLogSchema);