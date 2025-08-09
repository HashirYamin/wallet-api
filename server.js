import express from "express";
import dotenv from "dotenv";   
import { initDB } from "./config/db.js"; // Import the sql connection
import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";

dotenv.config();
const app = express();

//midleware 
app.use(rateLimiter)
app.use(express.json()); // Middleware to parse JSON bodies
//
// app.use((req,res,next)=>{
//     console.log("Hey we hit a request, the method is:", req.method);
//     next();
// })
const PORT = process.env.PORT || 5001; // Default to 5001 if PORT is not set



app.use("/api/transactions", transactionsRoute)

console.log("my port:", process.env.PORT);

initDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server is running on PORT:", PORT);
    });
})