import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/test-1';

app.use(cors());
app.use(express.json());

// database connection here
mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB successfully');
    await seedDatabase();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// data fetch api 
async function seedDatabase() {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log('Database is empty. Fetching products from Fakestore API...');
      
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error(`Fakestore API error: ${response.statusText}`);
      }
      
      const externalProducts = await response.json();
      console.log(`Fetched ${externalProducts.length} products. Seeding database...`);

     
      const seedProducts = externalProducts.map((p, idx) => {
        let gender = 'Unisex';
        let categoryName = p.category;
        
        if (p.category === "men's clothing") {
          gender = 'Men';
          categoryName = 'Men\'s Clothing';
        } else if (p.category === "women's clothing") {
          gender = 'Women';
          categoryName = 'Women\'s Clothing';
        } else if (p.category === "jewelery") {
          gender = 'Women';
          categoryName = 'Jewelry';
        } else if (p.category === "electronics") {
          categoryName = 'Electronics';
        }


        const brand = p.title.split(' ')[0] || 'Brand';
        const markup = 1.3 + (idx % 3) * 0.1;
        const originalPrice = Math.round(p.price * markup);

        return {
          title: p.title,
          brand: brand,
          description: p.description,
          price: Math.round(p.price),
          originalPrice: originalPrice,
          category: categoryName,
          gender: gender,
          image: p.image,
          rating: {
            rate: p.rating?.rate || 0,
            count: p.rating?.count || 0
          },
          tryAndBuy: idx % 2 === 0 
        };
      });

      await Product.insertMany(seedProducts);
      console.log('Database seeded successfully with Fakestore API products.');
    }
  } catch (error) {
    console.error('Error seeding database from external API:', error);
  }
}


// 1. GET all products
app.get('/api/products', async (req, res) => {
  try {
    const { category, gender, sort, search } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }
    if (gender) {
      query.gender = gender;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    let queryExec = Product.find(query);

    if (sort) {
      if (sort === 'price_asc') {
        queryExec = queryExec.sort({ price: 1 });
      } else if (sort === 'price_desc') {
        queryExec = queryExec.sort({ price: -1 });
      } else if (sort === 'rating_desc') {
        queryExec = queryExec.sort({ 'rating.rate': -1 });
      } else if (sort === 'newest') {
        queryExec = queryExec.sort({ createdAt: -1 });
      }
    }

    const products = await queryExec;
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
});

// 2. GET unique categories
app.get('/api/products/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories', error: error.message });
  }
});

// 3. GET product by ID 
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product', error: error.message });
  }
});

// 4. POST create a new product 
app.post('/api/products', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: 'Error creating product', error: error.message });
  }
});

// 5. PUT update a product by ID
app.put('/api/products/:id', async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: 'Error updating product', error: error.message });
  }
});

// 6. DELETE a product by ID 
app.delete('/api/products/:id', async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully', deletedProduct });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
});

// 7. Seed endpoint to manually trigger
app.post('/api/seed', async (req, res) => {
  try {
    await Product.deleteMany({});
    await seedDatabase();
    res.json({ message: 'Database reset and seeded successfully from Fakestore API!' });
  } catch (error) {
    res.status(500).json({ message: 'Error seeding database', error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
