const Url = require("../models/url.model");
const { nanoid } = require("nanoid");
// Create short URL
exports.createShortUrl = async (req, res) => {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({ message: "URL is required" });
        }

        const shortCode = nanoid(7);

        const url = await Url.create({
            originalUrl,
            shortCode,
        });
        res.status(201).json({
            shortUrl: `${req.protocol}://${req.get("host")}/${shortCode}`,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
// Redirect short URL
exports.redirectUrl = async (req, res) => {
    try {
        const { code } = req.params;

        const url = await Url.findOne({ shortCode: code });

        if (!url) {
            return res.status(404).json({ message: "URL not found" });
        }

        url.clicks++;
        await url.save();

        res.redirect(url.originalUrl);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
