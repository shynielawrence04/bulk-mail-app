const express = require("express");
const { sendBulkMail, getEmailHistory } = require("../controllers/emailController");

const router = express.Router();

router.post("/send", sendBulkMail);
router.get("/history", getEmailHistory);

module.exports = router;