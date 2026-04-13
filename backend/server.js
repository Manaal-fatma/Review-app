const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;
const DB_PATH = path.join(__dirname, "db.json");

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Hardcoded Users (no database needed) ────────────────────────────────────
const USERS = [
  { id: 1, username: "admin", password: "admin123", role: "admin" },
  { id: 2, username: "user",  password: "user123",  role: "user"  },
];

// ─── Helper: read & write DB ──────────────────────────────────────────────────
const readDB  = () => JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
const writeDB = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

// ═════════════════════════════════════════════════════════════════════════════
//  AUTH ROUTES
// ═════════════════════════════════════════════════════════════════════════════

// POST /api/login — validate username & password
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ error: "Username and password are required." });

  const user = USERS.find(
    (u) => u.username === username && u.password === password
  );

  if (!user)
    return res.status(401).json({ error: "Invalid username or password." });

  // Don't send the password back to frontend
  const { password: _, ...safeUser } = user;
  res.json({ message: "Login successful!", user: safeUser });
});

// ═════════════════════════════════════════════════════════════════════════════
//  PRODUCT ROUTES
// ═════════════════════════════════════════════════════════════════════════════

// GET /api/products — return all products
app.get("/api/products", (req, res) => {
  try {
    const db = readDB();
    res.json(db.products);
  } catch (err) {
    res.status(500).json({ error: "Could not read products." });
  }
});

// GET /api/products/:id — return a single product
app.get("/api/products/:id", (req, res) => {
  try {
    const db = readDB();
    const product = db.products.find((p) => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ error: "Product not found." });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Could not read product." });
  }
});

// ═════════════════════════════════════════════════════════════════════════════
//  REVIEW ROUTES
// ═════════════════════════════════════════════════════════════════════════════

// GET /api/products/:id/reviews — get reviews for a product
app.get("/api/products/:id/reviews", (req, res) => {
  try {
    const db = readDB();
    const product = db.products.find((p) => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ error: "Product not found." });
    res.json(product.reviews);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch reviews." });
  }
});

// POST /api/products/:id/reviews — add a new review
app.post("/api/products/:id/reviews", (req, res) => {
  try {
    const db = readDB();
    const productIndex = db.products.findIndex(
      (p) => p.id === parseInt(req.params.id)
    );
    if (productIndex === -1)
      return res.status(404).json({ error: "Product not found." });

    const { author, title, comment, rating, date } = req.body;

    if (!author || !comment || !rating)
      return res.status(400).json({ error: "author, comment, and rating are required." });

    if (rating < 1 || rating > 5)
      return res.status(400).json({ error: "Rating must be between 1 and 5." });

    const newReview = {
      id: Date.now(),
      author: author.trim(),
      title: title ? title.trim() : "",
      comment: comment.trim(),
      rating: parseInt(rating),
      date: date || new Date().toISOString(),
    };

    db.products[productIndex].reviews.unshift(newReview);
    writeDB(db);
    res.status(201).json(newReview);
  } catch (err) {
    res.status(500).json({ error: "Could not save review." });
  }
});

// DELETE /api/products/:productId/reviews/:reviewId — delete a review
app.delete("/api/products/:productId/reviews/:reviewId", (req, res) => {
  try {
    const db = readDB();
    const productIndex = db.products.findIndex(
      (p) => p.id === parseInt(req.params.productId)
    );
    if (productIndex === -1)
      return res.status(404).json({ error: "Product not found." });

    const before = db.products[productIndex].reviews.length;
    db.products[productIndex].reviews = db.products[productIndex].reviews.filter(
      (r) => r.id !== parseInt(req.params.reviewId)
    );

    if (db.products[productIndex].reviews.length === before)
      return res.status(404).json({ error: "Review not found." });

    writeDB(db);
    res.json({ message: "Review deleted successfully." });
  } catch (err) {
    res.status(500).json({ error: "Could not delete review." });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`   POST /api/login`);
  console.log(`   GET  /api/products`);
  console.log(`   GET  /api/products/:id`);
  console.log(`   GET  /api/products/:id/reviews`);
  console.log(`   POST /api/products/:id/reviews`);
  console.log(`   DELETE /api/products/:id/reviews/:reviewId`);
});
