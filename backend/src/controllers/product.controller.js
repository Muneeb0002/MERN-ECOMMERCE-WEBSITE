import Product from "../models/Product.model.js";
import { validationResult } from "express-validator";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { title, description, price, category, stock } = req.body;

    if (!req.file) return res.status(400).json({ message: "Image is required" });

    const product = await Product.create({
      title,
      description,
      price,
      category,
      stock,
      image: req.file.path, // Cloudinary URL
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL PRODUCTS
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// export const getAllProducts = async (req, res) => {
//   try {
//     // --- STEP 1: Inputs Lena (Frontend se) ---
//     // Hum page, limit, search aur category query se nikaalte hain
//     const page = Math.max(1, parseInt(req.query.page) || 1); // Kam se kam 1
//     const limit = Math.max(1, parseInt(req.query.limit) || 10); // Default 10 items
//     const search = req.query.search || ""; // Agar search nahi hai toh khali string
//     const category = req.query.category || ""; // Category filter (Optional)

//     // --- STEP 2: Skip Calculation ---
//     // Kitne products chor kar agle dikhane hain
//     const skipIndex = (page - 1) * limit;

//     // --- STEP 3: Query Object Banana (Filtration) ---
//     // Hum ek object banate hain jo database query mein jayega
//     let filterQuery = {};

//     // Agar user ne search kiya hai
//     if (search) {
//       filterQuery.name = { $regex: search, $options: 'i' }; // 'i' means case-insensitive
//     }

//     // Agar user ne category select ki hai
//     if (category) {
//       filterQuery.category = category;
//     }

//     // --- STEP 4: Database se Data Lana ---
//     // .find() mein query pass ki, phir limit aur skip lagaya
//     const products = await Product.find(filterQuery)
//       .sort({ createdAt: -1 }) // Naye products sabse upar
//       .limit(limit)
//       .skip(skipIndex);

//     // --- STEP 5: Total Records Ginna ---
//     // Yeh zaroori hai frontend par "Next" button dikhane ke liye
//     const totalProducts = await Product.countDocuments(filterQuery);

//     // --- STEP 6: Response Bhejna ---
//     res.json({
//       success: true,
//       page,
//       limit,
//       totalProducts,
//       totalPages: Math.ceil(totalProducts / limit), // Total pages ka formula
//       products
//     });

//   } catch (err) {
//     res.status(500).json({ success: false, message: "Server mein masla hai!" });
//   }
// }

// GET SINGLE PRODUCT
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const { title, description, price, category, stock } = req.body;

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    product.title = title || product.title;
    product.description = description || product.description;
    product.price = price || product.price;
    product.category = category || product.category;
    product.stock = stock != null ? stock : product.stock;

    if (req.file) product.image = req.file.path;

    await product.save();

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    
    await product.deleteOne();
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
