# 🛍️ E-Commerce API

A comprehensive Node.js REST API for managing an e-commerce platform with products, users, shopping carts, and orders.

## ✨ Features

- ✅ **Product Management** - Create, read, update, and delete products
- ✅ **User Management** - Manage user accounts and profiles
- ✅ **Shopping Cart** - Add/manage items in user carts
- ✅ **Order Management** - Create and track customer orders
- ✅ **In-Memory Database** - Works without MongoDB installation (development-friendly)
- ✅ **MongoDB Integration** - Connects to MongoDB when available (MongoDB Atlas or local)
- ✅ **Sample Data** - Pre-loaded with realistic dummy data for testing
- ✅ **RESTful API** - Standard HTTP methods (GET, POST, PUT, DELETE)

## 📁 Project Structure

```
practical6/
├── app.js                 # Main application entry point
├── package.json           # Project dependencies
├── .env                   # Environment variables (not tracked)
├── .gitignore             # Git ignore rules
├── config/
│   └── db.js              # Database connection logic (MongoDB + fallback)
├── models/
│   ├── Product.js         # Product schema
│   ├── User.js            # User schema
│   ├── Cart.js            # Shopping cart schema
│   └── Order.js           # Order schema
├── routes/
│   ├── productRoutes.js   # Product endpoints
│   ├── userRoutes.js      # User endpoints
│   ├── cartRoutes.js      # Cart endpoints
│   └── orderRoutes.js     # Order endpoints
└── seed.js                # Database seeding script
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)
- (Optional) MongoDB locally or MongoDB Atlas account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/KeyurPatel202307020132/practical6.git
   cd practical6
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   # For MongoDB Atlas (Cloud)
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerceDB?retryWrites=true&w=majority

   # For Local MongoDB
   # MONGODB_URI=mongodb://127.0.0.1:27017/ecommerceDB
   ```

4. **Start the application**
   ```bash
   npm start
   ```

   The server will run on `http://localhost:3000`

## 📚 API Endpoints

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get all products |
| POST | `/products` | Create a new product |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | Get all users |
| POST | `/users` | Create a new user |

### Shopping Cart

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cart` | Get all shopping carts |
| POST | `/cart` | Create a new cart |

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/orders` | Get all orders |
| POST | `/orders` | Create a new order |

## 💡 Usage Examples

### Get All Products

```bash
curl http://localhost:3000/products
```

**Response:**
```json
[
  {
    "_id": "1",
    "name": "iPhone 15 Pro",
    "price": 999,
    "category": "Electronics",
    "stock": 50
  },
  {
    "_id": "2",
    "name": "MacBook Air M3",
    "price": 1299,
    "category": "Electronics",
    "stock": 30
  }
]
```

### Create a New Product

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Apple Watch",
    "price": 399,
    "category": "Electronics",
    "stock": 25
  }'
```

### Get All Users

```bash
curl http://localhost:3000/users
```

**Response:**
```json
[
  {
    "_id": "1",
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  },
  {
    "_id": "2",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "password123"
  }
]
```

### Create a New User

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Wilson",
    "email": "bob@example.com",
    "password": "password123"
  }'
```

### Create an Order

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "1",
    "products": [
      {"productId": "1", "quantity": 2},
      {"productId": "3", "quantity": 1}
    ],
    "totalAmount": 2197,
    "status": "pending"
  }'
```

### Get All Orders

```bash
curl http://localhost:3000/orders
```

## 📊 Sample Data

The application comes pre-loaded with realistic dummy data:

### Products (6 items)
- iPhone 15 Pro - $999
- MacBook Air M3 - $1,299
- Nike Air Max - $150
- Samsung 4K TV - $799
- Levi's Jeans - $89
- Coffee Maker - $199

### Users (3 accounts)
- John Doe (john@example.com)
- Jane Smith (jane@example.com)
- Bob Johnson (bob@example.com)

### Orders (3 examples)
- Order 1: Completed - $1,149
- Order 2: Pending - $799
- Order 3: Shipped - $467

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/ecommerceDB` |

### Database Options

**Option 1: In-Memory Database (Default)**
- Works immediately without installation
- Perfect for development and testing
- Data resets on application restart

**Option 2: Local MongoDB**
1. Install MongoDB Community Edition
2. Start MongoDB: `mongod`
3. Set environment variable accordingly
4. Run seed script: `npm run seed`

**Option 3: MongoDB Atlas (Cloud)**
1. Create free account at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Get connection string from Atlas dashboard
3. Update `.env` file with your connection string
4. Run seed script: `npm run seed`

## 📝 Available Scripts

```bash
# Start the server
npm start

# Seed the database with sample data
npm run seed

# Run tests
npm test
```

## 🏗️ Architecture

### Backend Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Body Parser**: body-parser middleware
- **Environment**: dotenv for configuration

### Data Flow
1. Client sends HTTP request
2. Express routes to appropriate handler
3. Handler queries in-memory/database
4. Response returned as JSON
5. Client receives data

## ⚠️ Current Limitations

- **No Authentication**: Requests are not authenticated
- **No Authorization**: No role-based access control
- **No Validation**: Input data is not validated
- **No Error Handling**: Limited error handling and logging
- **No Rate Limiting**: No API rate limiting implemented
- **Development Only**: Not production-ready

## 🚀 Future Enhancements

- [ ] User authentication with JWT
- [ ] Role-based access control (Admin, User)
- [ ] Input validation and sanitization
- [ ] Comprehensive error handling
- [ ] API rate limiting
- [ ] Request logging
- [ ] API documentation with Swagger/OpenAPI
- [ ] Unit and integration tests
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Product search and filtering
- [ ] User reviews and ratings

## 🐛 Troubleshooting

### Port Already in Use
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB Connection Fails
- Ensure MongoDB is running (`mongod` command)
- Or use MongoDB Atlas with correct connection string
- The app will fallback to in-memory data

### Large Files Warning
- Ensure `.gitignore` is properly configured
- Run `git gc --aggressive` to clean repository
- Exclude `node_modules/` from version control

## 📄 License

This project is open source and available under the ISC License.

## 👤 Author

**Keyur Patel** (202307020132)

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Happy Coding! 🎉**

Last Updated: March 6, 2026