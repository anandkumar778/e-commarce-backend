require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
 const multer = require("multer")
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const adminRoutes = require("./routes/adminRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const path = require("path");  // ⭐⭐ IMPORTANT — Fix for path error ⭐⭐
const app = express();
app.use(cors());
app.use(express.json());
  
// ⭐ Uploads folder serve
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ------- STATIC FOLDER (IMPORTANT) -------
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ------- MULTER STORAGE SETUP -------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // folder where images will be saved
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// File filter (only images)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(null, false);
  }
};

const upload = multer({ storage: storage, fileFilter: fileFilter });

// ------- API ROUTE FOR UPLOAD IMAGE -------
app.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No image uploaded" });
  }


  const imageUrl = `http://localhost:8000/uploads/${req.file.filename}`;

  res.json({

    message: "Image uploaded successfully",
    imageUrl: imageUrl,
  });

});

// routes
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);
app.use("/uploads", express.static("uploads"));

// error handlers
app.use(notFound);

app.use(errorHandler);

const PORT = process.env.PORT || 8000;

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      // options not required for mongoose 6+
    });
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

start();
