const express = require("express");
require("express-async-errors")

const app = express();
const notfoundMiddle = require("./middleware/not-found")
const errrorMiddleware = require("./middleware/error-handler");
const connectDB = require("./db/connect");
const ProductsRouter = require("./routes/products");

const port = process.env.PORT || 3000

//midleware
app.use(express.json())

//routes
app.get('/',(req,res)=> {
    res.send('<h1>Store Api</h1> <a href="/api/v1/products">Products routes</a>')
})
//porducts routes

app.use("/api/v1/products", ProductsRouter)

app.use(notfoundMiddle)
app.use(errrorMiddleware)

const start = async ()=>{
    try{
        await connectDB(process.env.MONGO_URI)
        app.listen(port,()=>{
            console.log(`Successfully Connected,and listening at Port ${port}`);
    
        })
    }catch(error){
        console.log(error)
    }
}

start()
