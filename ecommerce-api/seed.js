const dotenv = require("dotenv");

const connectDB = require("./db/connectDB");

const Category = require("./models/Category");
const Product = require("./models/Product");

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Delete old data
    await Product.deleteMany();
    await Category.deleteMany();

    console.log("🗑️ Old Data Deleted");

    // Create Categories
    const categories = [];

    categories.push(
      await Category.create({
        name: "Electronics",
        description: "Electronic devices and gadgets",
      })
    );

    categories.push(
      await Category.create({
        name: "Clothing",
        description: "Men and Women Clothing",
      })
    );

    categories.push(
      await Category.create({
        name: "Books",
        description: "Books and Novels",
      })
    );

    console.log("✅ Categories Added");

    await Product.insertMany([
  {
    name: "iPhone 16",
    description: "Apple Smartphone",
    price: 999,
    stock: 10,
    category: categories[0]._id,
    images: ["iphone.jpg"],
  },
  {
    name: "Samsung S25",
    description: "Samsung Smartphone",
    price: 850,
    stock: 15,
    category: categories[0]._id,
    images: ["samsung.jpg"],
  },
  {
    name: "T-Shirt",
    description: "Cotton T-Shirt",
    price: 30,
    stock: 50,
    category: categories[1]._id,
    images: ["shirt.jpg"],
  },
  {
    name: "Jeans",
    description: "Blue Jeans",
    price: 45,
    stock: 20,
    category: categories[1]._id,
    images: ["jeans.jpg"],
  },
  {
    name: "Clean Code",
    description: "Programming Book",
    price: 40,
    stock: 12,
    category: categories[2]._id,
    images: ["clean-code.jpg"],
  },
  {
    name: "Atomic Habits",
    description: "Self Development Book",
    price: 25,
    stock: 18,
    category: categories[2]._id,
    images: ["atomic-habits.jpg"],
  },
]);

console.log("✅ Products Added");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDatabase();