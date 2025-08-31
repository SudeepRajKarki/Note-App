import express from "express"
import cors from "cors";
import notesroute from "./Routes/notesroute.js";
import { connectdb } from "./config/db.js";
import dotenv from 'dotenv';
import rateLimiter from "./middleware/ratelimiter.js";
dotenv.config();
const PORT=process.env.PORT;

const app=express();
app.use(cors({
  origin:"http://localhost:5173"}
));
app.use(rateLimiter);
app.use(express.json());


app.use("/api/notes", notesroute);

connectdb().then(()=>{
app.listen(PORT, () =>{
  console.log("server running in port 5001");
});
});


