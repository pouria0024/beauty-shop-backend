# Beauty Shop — Database Schema

DB: MongoDB (local)  
Database name: beauty-shop  
Collections: users, products, orders  
Timestamps: All collections have createdAt and updatedAt automatically.

---

## 1) users (مدل کاربران)

| Field      | Type     | Required | Unique | Default   | Notes                         |
|------------|----------|----------|--------|-----------|-------------------------------|
| _id        | ObjectId | ✓        | ✓      | auto      | Primary key                   |
| name       | String   | ✓        | ✗      | —         |                               |
| email      | String   | ✓        | ✓      | —         | باید یکتا باشد                |
| password   | String   | ✓        | ✗      | —         | هش شده با bcrypt              |
| isAdmin    | Boolean  | ✗        | ✗      | false   | تعیین دسترسی ادمین            |
| createdAt  | Date     | auto     | ✗      | now       |                               |
| updatedAt  | Date     | auto     | ✗      | now       |                               |

---

## 2) products (مدل محصولات)

| Field        | Type     | Required | Unique | Default | Notes                          |
|--------------|----------|----------|--------|---------|--------------------------------|
| _id          | ObjectId | ✓        | ✓      | auto    |                                |
| name         | String   | ✓        | ✗      | —       |                                |
| price        | Number   | ✓        | ✗      | —       |                                |
| description  | String   | ✗        | ✗      | —       |                                |
| category     | String   | ✓        | ✗      | —       |                                |
| image        | String   | ✗        | ✗      | —       | مسیر عکس آپلود شده             |
| countInStock | Number   | ✗        | ✗      | 0     | موجودی انبار                   |
| createdAt    | Date     | auto     | ✗      | now     |                                |
| updatedAt    | Date     | auto     | ✗      | now     |                                |

---

## 3) orders (مدل سفارشات)

| Field           | Type       | Required | Default   | Notes                                  |
|-----------------|------------|----------|-----------|----------------------------------------|
| _id             | ObjectId   | ✓        | auto      |                                        |
| user            | ObjectId   | ✓        | —         | ref: User                            |
| orderItems      | Array      | ✓        | —         | لیست محصولات سفارش داده شده            |
| orderItems[].name     | String   | ✓      | —         | snapshot از اسم محصول                  |
| orderItems[].quantity | Number   | ✓      | —         |                                        |
| orderItems[].price    | Number   | ✓      | —         | snapshot از قیمت محصول                 |
| orderItems[].product  | ObjectId | ✓      | —         | ref: Product                         |
| shippingAddress | String     | ✓        | —         | آدرس پستی                              |
| totalPrice      | Number     | ✓        | —         | جمع کل قیمت                            |
| isPaid          | Boolean    | ✗        | false   | آیا پرداخت شده؟                        |
| paidAt          | Date       | ✗        | —         | زمان پرداخت                            |
| isDelivered     | Boolean    | ✗        | false   | آیا تحویل داده شده؟                    |
| deliveredAt     | Date       | ✗        | —         | زمان تحویل                             |
| createdAt       | Date       | auto     | now       |                                        |
| updatedAt       | Date       | auto     | now       |                                        |

---

## Relationships