import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import resumeRoutes from "./routes/resume.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import aiFeedbackRoutes from "./routes/aiFeedback.routes.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});