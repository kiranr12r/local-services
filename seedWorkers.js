import mongoose from "mongoose";
import Worker from "./models/Worker.js";

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/localservices", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected for seeding"))
.catch(err => console.error(err));

// Seed data
const workers = [
  { name: "Ramesh Kumar", service: "Plumber", phone: "9876543210" },
  { name: "Suresh Gupta", service: "Electrician", phone: "9876501234" },
  { name: "Arun Singh", service: "Carpenter", phone: "9123456780" },
  { name: "Meena Sharma", service: "Cleaner", phone: "9988776655" },
  { name: "Ravi Patel", service: "Mover", phone: "9123412345" },
  { name: "Anita Verma", service: "Construction Worker", phone: "9012345678" }
];

// Insert into DB
Worker.insertMany(workers)
  .then(() => {
    console.log("✅ Workers added!");
    mongoose.connection.close();
  })
  .catch(err => {
    console.error("❌ Error adding workers:", err);
    mongoose.connection.close();
  });
