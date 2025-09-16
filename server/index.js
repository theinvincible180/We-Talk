import express from "express"
import cors from "cors" // Cross Origin Resource Sharing- allowes frontend and backend comm
import dotenv from "dotenv" // used to load env variables
import cookieParser from "cookie-parser" // Parses cookies from incoming requests
import dbConnect from "./db/dbConnect.js";
import authRoutes from "./routes/authRoutes.js"; // Importing auth routes
dotenv.config();

const app = express(); // Create an express app
app.use(cors());
app.use(express.json());
app.use(cookieParser()); // read cookies
app.use('/api/auth',authRoutes); // Use auth routes

app.use(express.json());

const PORT = process.env.PORT || 3000;

const allowedOrigins = [""];
// middleware- only allow these origins
app.use(cors({
    origin : function(origin, callback) {
        if(!origin || allowedOrigins.includes(origin)){
            callback(null, true);
        }
        else{
            callback(new Error("Invalid Request"));
        }
    },
    credentials: true, //for cookies 
    methods: ["GET", "POST", "PUT", "DELETE"] //methods
}))

app.get('/', (req, res)=>{
    res.json({ message: `✅ Server is running on port ${PORT}` });
})

 app.listen(PORT, async() => {
    await dbConnect();
    console.log(`✅ Server is running on port ${PORT}`);
 })