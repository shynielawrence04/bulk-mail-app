const nodemailer = require("nodemailer");
const EmailLog = require("../models/EmailLog");

const sendBulkMail = async (req, res) => {
  try {
    const { subject, body, recipients } = req.body;

    if (!subject || !body || !Array.isArray(recipients) || recipients.length === 0) {
      return res.status(400).json({
        message: "Recipients, subject, and message are required.",
      });
    }

    const cleanedRecipients = recipients
      .map((email) => String(email).trim())
      .filter((email) => email !== "");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: cleanedRecipients.join(","),
      subject,
      text: body,
    });

    await EmailLog.create({
      subject,
      body,
      recipients: cleanedRecipients,
      status: "Success",
      errorMessage: "",
    });

    return res.status(200).json({
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error("Mail send error:", error.message);

    await EmailLog.create({
      subject: req.body.subject || "",
      body: req.body.body || "",
      recipients: Array.isArray(req.body.recipients) ? req.body.recipients : [],
      status: "Failed",
      errorMessage: error.message,
    });

    return res.status(500).json({
      message: error.message || "Failed to send email.",
    });
  }
};

const getEmailHistory = async (req, res) => {
  try {
    const emails = await EmailLog.find().sort({ createdAt: -1 });
    return res.status(200).json(emails);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch email history.",
    });
  }
};

module.exports = { sendBulkMail, getEmailHistory };