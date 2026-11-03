require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./user');
const Product = require('./product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/beauty-shop';

const seedDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to database.');

        await User.deleteMany();
        await Product.deleteMany();
        console.log('Old data deleted.');

        const hashedPassword = await bcrypt.hash('123456', 10);
        const adminUser = new User({
            name: 'Admin',
            email: 'admin@shop.com',
            password: hashedPassword,
            isAdmin: true
        });
        await adminUser.save();
        console.log('Admin user created. (Email: admin@shop.com | Pass: 123456)');

        const products = [
            {
                name: 'Vitamin C Moisturizer',
                price: 250000,
                description: 'Hydrating cream for dry skin',
                category: 'Skincare',
                image: '/uploads/sample1.jpg',
                countInStock: 15
            },
            {
                name: 'Matte Lipstick',
                price: 180000,
                description: 'Long-lasting matte lipstick',
                category: 'Makeup',
                image: '/uploads/sample2.jpg',
                countInStock: 30
            },
            {
                name: 'Eye Anti-Wrinkle Serum',
                price: 420000,
                description: 'Reduces fine lines and eye puffiness',
                category: 'Skincare',
                image: '/uploads/sample3.jpg',
                countInStock: 10
            }
        ];

        await Product.insertMany(products);
        console.log('3 sample products created.');

        console.log('Database seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();