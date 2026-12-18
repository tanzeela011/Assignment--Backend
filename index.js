
import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});


// product schema 
const productschema =new mongoose.Schema({
    name : String,
    price : Number,
   quantity: Number,
   category : String,
  supplierId : Number,

})


// supplierschema 
const supplierschema =new mongoose.Schema({
    name : String,
    email: String,
   phone: Number,
   address : String,
})

// product model
const product = mongoose.model("product",productschema)

// supplier model
const supplier = mongoose.model("supplier",supplierschema)


// performing product CRUD 
// Add a new product.
app.post("/postproduct",async(req,res)=>{
    const data = await product.create(req.body);
    res.json(data);
});

// Get all products.
app.get("/getdata",async(req,res)=>{
    const data = await product.find(req.body);
    res.json(data);
});

// Get a single product by ID.
app.get("/finddata/:id",async(req,res)=>{
    let id = req.params.id
    const data = await product.findById(id);
    res.json(data);
});

// Update product details.
app.put("/putdata/:id",async(req,res)=>{
    const data = await product.findByIdAndUpdate(
        req.params.id,
        req.body);
    res.json(data);
});

// Delete a product.
app.delete("/deletedata/:id",async(req,res)=>{
    const data = await product.findByIdAndDelete(req.params.id);
    res.json(data);
});

// performing supplier CRUD 

// Add a new supplier.
app.post('/postsuppliers',async(req,res)=>{
    const data = await supplier.create(req.body);
    res.json(data);
});

// Get all suppliers.
app.get("/getsuppliers",async(req,res)=>{
    const data = await supplier.find(req.body);
    res.json(data);
});

// Get a single supplier by ID.
app.get("/getsupplier/:id",async(req,res)=>{
    let id = req.params.id
    const data = await supplier.findById(id);
    res.json(data);
});

// Update supplier details.
 app.put("/updatesupplier/:id",async(req,res)=>{
    const data = await supplier.findByIdAndUpdate(
        req.params.id,
        req.body
    );
    res.json(data);
 });

//  Delete a supplier.
app.delete("/deletesupplier/:id",async(req,res)=>{
    const data = await supplier.findByIdAndDelete(req.params.id);
    res.json(data);
});




// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Luxury Car Booking System");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
