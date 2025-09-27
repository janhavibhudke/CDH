const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "yourSecretKey"; 

const app = express();
app.use(cors());
app.use(express.json());

// 1) Connect to MongoDB
mongoose.connect(
  "mongodb+srv://janhavi:imzuUIUk0P4SJ3DL@cluster0.a34dviv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
.then(() => console.log("✅ MongoDB Atlas Connected"))
.catch(err => console.error("❌ MongoDB Atlas Error:", err));

/* 
   MODELS
*/
const UserSchema = new mongoose.Schema({
  phone: { type: String, required: true, unique: true },
  email: { type: String, required: false, unique: true, sparse: true }, // ✅ optional + sparse
  password: { type: String, required: true }
});
const User = mongoose.model("User", UserSchema);

const WorkerSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String,
  city: String,
  pincode: String,
  category: String,
  gender: String,
  experience: Number,
  availability: String,
  aadhaar: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" } 
});
const Worker = mongoose.model("Worker", WorkerSchema);

/* 
   AUTH MIDDLEWARE
 */
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ success: false, message: "No token provided" });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ success: false, message: "Invalid token" });
    req.userId = decoded.id;
    next();
  });
}

// Routes

//Signup
app.post("/signup", async (req, res) => {
  try {
    console.log("📩 Signup request body:", req.body);

    const { phone, email, password } = req.body;

    if (!phone || !password) {
      console.log("⚠️ Missing phone or password");
      return res.json({ success: false, message: "Phone and password required" });
    }

    const existingPhone = await User.findOne({ phone });
    if (existingPhone) {
      console.log("⚠️ Phone already registered:", phone);
      return res.json({ success: false, message: "Phone already registered" });
    }

    if (email) {
      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        console.log("⚠️ Email already registered:", email);
        return res.json({ success: false, message: "Email already registered" });
      }
    }

    const hashedPwd = await bcrypt.hash(password, 10);
    const user = new User({ phone, email: email || null, password: hashedPwd });
    await user.save();

    console.log("✅ User registered successfully:", phone);
    res.json({ success: true, message: "User registered successfully" });
  } catch (err) {
    console.error("❌ Signup Error:", err.message, err.stack);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    console.log("📩 Login request body:", req.body); // 👈 debug log

    const { phone, password } = req.body;
    if (!phone || !password) {
      return res.json({ success: false, message: "Phone and password required" });
    }

    const user = await User.findOne({ phone });
    if (!user) return res.json({ success: false, message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ success: false, message: "Invalid password" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ success: true, token });
  } catch (err) {
    console.error("❌ Login Error:", err.message, err.stack); // 👈 log full details
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.post("/add-worker", authMiddleware, async (req, res) => {
  try {
    const { aadhaar } = req.body;

    const existing = await Worker.findOne({ aadhaar });
    if (existing) {
      return res.status(400).json({ error: "⚠️ Aadhaar number already registered." });
    }

    const worker = new Worker({
      ...req.body,
      createdBy: req.userId
    });
    await worker.save();

    res.json({ message: "✅ Worker registered successfully." });
  } catch (err) {
    console.error("❌ Add Worker Error:", err);
    res.status(500).json({ error: "❌ Server error." });
  }
});

app.post("/find-worker", authMiddleware, async (req, res) => {
  try {
    const { location, category, gender } = req.body;
    const query = {};
    if (location) query.city = location;
    if (category) query.category = category;
    if (gender && gender !== "any") query.gender = gender;

    const workers = await Worker.find(query).populate("createdBy", "phone email");
    res.json(workers);
  } catch (err) {
    console.error("❌ Find Worker Error:", err);
    res.status(400).json({ error: err.message });
  }
});

//  Get All Workers 
app.get("/workers", async (req, res) => {
  try {
    const workers = await Worker.find().populate("createdBy", "phone email");
    res.json(workers);
  } catch (err) {
    res.status(500).json({ error: "❌ Could not fetch workers." });
  }
});
const path = require("path");

// Serve frontend (static files)
app.use(express.static(path.join(__dirname, "../frontend")));

// Catch-all to serve index.html for unknown routes (SPA support)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});


  //  START SERVER
//  START SERVER
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
