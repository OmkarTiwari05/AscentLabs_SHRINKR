
const express = require("express");
const crypto = require("crypto");
const Url = require("../models/Url");

const router = express.Router();

// 1. Create a short URL
router.post("/api/urls", async (req, res) => {
  try {
    const { originalUrl, customCode } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        message: "Please provide a URL",
      });
    }

    // Validate original URL
    let parsedUrl;

    try {
      parsedUrl = new URL(originalUrl);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid URL",
      });
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        success: false,
        message: "Only HTTP and HTTPS URLs are allowed",
      });
    }

    let shortCode;

    // Use custom code if provided
    if (customCode && customCode.trim()) {
      shortCode = customCode.trim();

      // Allow letters, numbers and hyphens
      if (!/^[a-zA-Z0-9-]{3,20}$/.test(shortCode)) {
        return res.status(400).json({
          success: false,
          message:
            "Custom code must be 3-20 characters and contain only letters, numbers or hyphens.",
        });
      }

      const existingUrl = await Url.findOne({ shortCode });

      if (existingUrl) {
        return res.status(409).json({
          success: false,
          message: "This custom code is already taken. Try another one.",
        });
      }
    } else {
      // Automatically generate a unique code
      let existingUrl;

      do {
        shortCode = crypto.randomBytes(4).toString("hex").slice(0, 6);
        existingUrl = await Url.findOne({ shortCode });
      } while (existingUrl);
    }

    // Save URL in MongoDB
    const newUrl = await Url.create({
      originalUrl: parsedUrl.href,
      shortCode,
    });

    res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      data: {
        originalUrl: newUrl.originalUrl,
        shortCode: newUrl.shortCode,
        shortUrl: `${req.protocol}://${req.get("host")}/${newUrl.shortCode}`,
        clicks: newUrl.clicks,
      },
    });
  } catch (error) {
    // Handle duplicate code in case two requests happen together
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This short code is already taken. Try another one.",
      });
    }

    console.error("Create URL error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while creating short URL",
    });
  }
});

// 2. Get all URLs
router.get("/api/urls", async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: urls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch URLs",
    });
  }
});

// 3. Redirect using short code and track clicks
router.get("/:shortCode", async (req, res) => {
  try {
    const url = await Url.findOneAndUpdate(
      { shortCode: req.params.shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) {
      return res.status(404).send("Short URL not found");
    }

    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).send("Server error");
  }
});

module.exports = router;
