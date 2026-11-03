const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, index: true }, // index اضافه شد برای سرعت جستجو
    price: { type: Number, required: true, min: 0 }, // min اضافه شد که قیمت منفی نشه
    description: { type: String },
    category: { type: String, required: true, index: true }, // index اضافه شد برای فیلتر دسته‌بندی
    image: { type: String },
    countInStock: { type: Number, default: 0, min: 0 } // min اضافه شد که موجودی منفی نشه
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;