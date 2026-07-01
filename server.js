const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./config/db")
const chatRoutes = require("./routes/chatRoutes")
dotenv.config();
const app = express();
connectDB();
app.use(cors());
app.use(express.json());

// console.log("OPEN AI KEY "+process.env.OPENAI_KEY);

app.get("/",(req,res)=>{
    res.send("Student Doubt Solver API is Running");
})

app.use("/api",chatRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT,()=>{
    // console.log("Server Started at http://localhost:"+PORT);
    console.log(`Server Started 2 at http://localhost:${PORT}`);
});