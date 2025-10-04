import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/dbconfig.js";
import tasks from "./router.js";
import cors from "cors";
dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use("/api", tasks);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`server is listening on port ${PORT}`);
});
