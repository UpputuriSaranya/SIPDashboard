import "dotenv/config";
import express, { Application } from "express";
import cors from "cors";
import investorRoutes from "./routes/sipinvestorroute";

const app: Application = express();

app.use(cors());
app.use(express.json());
app.use("/api", investorRoutes);

const PORT: string | number = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});