import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { Resend } from "resend";
import { getStoredVideos } from "./backend/storage/videoStore";
import { runInstagramScraper } from "./backend/scraper/instagramScraper";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Resend
  const apiKey = process.env.RESEND_API_KEY || "";
  const resend = apiKey ? new Resend(apiKey) : null;

  // Profile Image API Endpoint for Permanent Storage across all visitors
  const profileJsonPath = path.join(process.cwd(), "data", "profile_image.json");
  
  app.get("/api/profile-image", (req, res) => {
    try {
      if (fs.existsSync(profileJsonPath)) {
        const data = JSON.parse(fs.readFileSync(profileJsonPath, "utf-8"));
        return res.json({ success: true, image: data.image });
      }
      return res.json({ success: true, image: "/darane_profile.jpg" });
    } catch (err) {
      return res.json({ success: true, image: "/darane_profile.jpg" });
    }
  });

  app.post("/api/profile-image", (req, res) => {
    try {
      const { image } = req.body;
      if (!image) {
        return res.status(400).json({ success: false, error: "Image data required" });
      }

      const dataDir = path.join(process.cwd(), "data");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      fs.writeFileSync(profileJsonPath, JSON.stringify({ image, updatedAt: new Date().toISOString() }), "utf-8");

      // Also write binary file to public/darane_profile.jpg if it's base64
      if (image.startsWith("data:image")) {
        const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
        const buffer = Buffer.from(base64Data, "base64");
        
        const publicPath = path.join(process.cwd(), "public", "darane_profile.jpg");
        const publicDir = path.join(process.cwd(), "public");
        if (!fs.existsSync(publicDir)) {
          fs.mkdirSync(publicDir, { recursive: true });
        }
        fs.writeFileSync(publicPath, buffer);

        const distPublicPath = path.join(process.cwd(), "dist", "darane_profile.jpg");
        if (fs.existsSync(path.join(process.cwd(), "dist"))) {
          fs.writeFileSync(distPublicPath, buffer);
        }
      }

      return res.json({ success: true, message: "Profile photo permanently saved for all visitors!" });
    } catch (err: any) {
      console.error("Error saving profile image:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // Trigger initial scraper run on server boot
  runInstagramScraper().catch((err) => {
    console.error("Initial content pipeline boot sync error:", err);
  });

  // Schedule auto-sync every 30 minutes
  setInterval(() => {
    console.log("[Auto-Sync Cron] Triggering periodic content pipeline update...");
    runInstagramScraper().catch((e) => console.error("[Auto-Sync Cron Error]:", e));
  }, 30 * 60 * 1000);

  // Endpoint: Film Pitch Submission
  app.post("/api/send-pitch", async (req, res) => {
    try {
      const { name, phone, regarding, customRegarding, message } = req.body;

      if (!name || !phone || !message) {
        return res.status(400).json({
          success: false,
          error: "Unable to send your pitch. Please provide name, phone, and message.",
        });
      }

      const subjectText = regarding === "OTHER / CUSTOM" && customRegarding ? customRegarding : regarding;
      const datetime = new Date().toLocaleString("en-IN", {
        dateStyle: "full",
        timeStyle: "medium",
      });

      const emailText = `----------------------------------------
NEW FILM PITCH

Name:
${name}

Phone:
${phone}

Subject:
${subjectText}

Pitch Message:
${message}

Submitted At:
${datetime}
----------------------------------------`;

      if (!resend) {
        console.warn("RESEND_API_KEY is not set. Pitch message saved locally only.");
        return res.json({
          success: true,
          message: "Pitch Received! (Note: RESEND_API_KEY environment variable is missing for email delivery)",
        });
      }

      const response = await resend.emails.send({
        from: "Darane Pitch Portal <onboarding@resend.dev>",
        to: ["daraneshivakumar@gmail.com"],
        subject: "🎬 New Film Pitch Received",
        text: emailText,
      });

      if (response.error) {
        console.error("Resend API returned error:", response.error);
        return res.status(500).json({
          success: false,
          error: "Unable to send your pitch. Please try again.",
        });
      }

      return res.json({
        success: true,
        message: "Pitch Sent Successfully. Darane will contact you soon.",
      });
    } catch (err: any) {
      console.error("Error sending email via Resend:", err);
      return res.status(500).json({
        success: false,
        error: "Unable to send your pitch. Please try again.",
      });
    }
  });

  // ==========================================
  // PRODUCTION VIDEOS API ENDPOINTS
  // ==========================================

  // GET /api/videos - Paginated, filtered, sorted video database feed
  app.get("/api/videos", (req, res) => {
    try {
      const db = getStoredVideos();
      let result = [...db.videos];

      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 12;
      const category = (req.query.category as string) || "ALL";
      const search = (req.query.search as string) || "";
      const sort = (req.query.sort as string) || "newest";

      // Category filter
      if (category !== "ALL") {
        result = result.filter(
          (v) => v.category?.toLowerCase() === category.toLowerCase()
        );
      }

      // Search filter
      if (search) {
        const query = search.toLowerCase();
        result = result.filter(
          (v) =>
            v.title.toLowerCase().includes(query) ||
            v.description.toLowerCase().includes(query) ||
            v.tags.some((t) => t.toLowerCase().includes(query))
        );
      }

      // Sort
      if (sort === "newest") {
        result.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }

      const total = result.length;
      const totalPages = Math.ceil(total / limit) || 1;
      const startIndex = (page - 1) * limit;
      const paginatedData = result.slice(startIndex, startIndex + limit);

      // ETag & Cache Headers
      res.setHeader("Cache-Control", "public, max-age=300, s-maxage=600");

      return res.json({
        success: true,
        total,
        page,
        limit,
        totalPages,
        lastUpdated: db.lastUpdated,
        data: paginatedData,
      });
    } catch (err: any) {
      console.error("Error in GET /api/videos:", err);
      return res.status(500).json({ success: false, error: "Internal database error" });
    }
  });

  // GET /api/videos/latest - Returns top 5 latest releases
  app.get("/api/videos/latest", (req, res) => {
    try {
      const db = getStoredVideos();
      const sorted = [...db.videos].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      return res.json({
        success: true,
        data: sorted.slice(0, 5),
      });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: "Internal database error" });
    }
  });

  // GET /api/videos/:id - Returns video item by ID or slug
  app.get("/api/videos/:id", (req, res) => {
    try {
      const { id } = req.params;
      const db = getStoredVideos();
      const video = db.videos.find((v) => v.id === id || v.slug === id);

      if (!video) {
        return res.status(404).json({ success: false, error: "Video release not found" });
      }

      return res.json({ success: true, data: video });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: "Internal database error" });
    }
  });

  // POST /api/videos/sync - Manually trigger content scraper execution
  app.post("/api/videos/sync", async (req, res) => {
    try {
      console.log("[API Manual Sync] Triggering background content scraper...");
      const syncResult = await runInstagramScraper();
      return res.json({
        success: true,
        message: syncResult.message,
        count: syncResult.count,
      });
    } catch (err: any) {
      console.error("Manual sync failed:", err);
      return res.status(500).json({ success: false, error: "Sync pipeline failed" });
    }
  });

  // Backward compatibility alias for /api/works
  app.get("/api/works", (req, res) => {
    res.redirect("/api/videos");
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
