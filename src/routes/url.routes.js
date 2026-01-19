const express = require("express");
const router = express.Router();
const {
    createShortUrl,
    redirectUrl,
} = require("../controllers/url.controller");
router.post("/api/shorten", createShortUrl);
router.get("/:code", redirectUrl);
module.exports = router;
