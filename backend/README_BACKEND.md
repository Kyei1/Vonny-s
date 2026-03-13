# Vonny's Stitches Backend

A production-ready Node.js + Express backend for Vonny's Stitches with MySQL database, featuring comprehensive order management with stock safety validation.

## 🚀 Features

- **Database Management**: MySQL with Knex.js query builder
- **Order Management**: Complete CRUD operations with stock safety
- **Stock Validation**: Prevents overselling with real-time inventory checks
- **Database Transactions**: Ensures data consistency
- **Input Validation**: Comprehensive validation using express-validator
- **Security**: Helmet, CORS, rate limiting
- **Logging**: Winston-based logging system
- **Testing**: Jest unit tests for critical business logic
- **API Documentation**: OpenAPI/Swagger ready

## 📋 Prerequisites

- Node.js 18+ 
- MySQL 8.0+
- npm or yarn

## 🛠️ Installation

1. **Clone and navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   # Copy environment file
   cp env.example .env
   
   # Edit .env with your database credentials
   nano .env
   ```

4. **Database setup**
   ```bash
   # Create MySQL database
   mysql -u root -p
   CREATE DATABASE Vonnys_Stitches_DB;
   exit;
   
   # Run migrations
   npm run migrate
   
   # Seed the database
   npm run seed
   ```

## 🗄️ Database Operations

### Migrations
```bash
# Run all pending migrations
npm run migrate

# Rollback last migration
npm run migrate:rollback

# Rollback all migrations
npm run migrate:rollback --all

# Reset database (rollback + migrate + seed)
npm run db:reset
```

### Seeds
```bash
# Run all seeders
npm run seed

# Run specific seeder
npx knex seed:run --specific=001_seed_data.js
```

## 🚀 Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm test -- orderService.test.js
```

## 📚 API Endpoints

### Orders API

#### Create Order
```http
POST /api/orders
Content-Type: application/json

{
  "customerId": 1,
  "employeeId": 2,
  "measurementId": 1,
  "items": [
    {
      "materialId": 1,
      "quantity": 2.0,
      "unitPrice": 100.0,
      "description": "Navy wool suit"
    }
  ],
  "notes": "Customer prefers slim fit"
}
```

**Response (Success - 201)**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "order": {
      "OrderID": 123,
      "CustomerID": 1,
      "TotalAmount": 200.00,
      "Status": "Pending",
      "items": [...]
    },
    "remainingStock": [
      {
        "MaterialID": 1,
        "MaterialName": "Italian Wool - Navy Blue",
        "QuantityInStock": 13.00
      }
    ]
  }
}
```

**Response (Stock Insufficient - 400)**
```json
{
  "success": false,
  "message": "Insufficient stock for some materials",
  "error": "STOCK_INSUFFICIENT"
}
```

#### Get Orders
```http
GET /api/orders?status=Pending&page=1&limit=20
```

#### Get Order by ID
```http
GET /api/orders/123
```

#### Update Order Status
```http
PATCH /api/orders/123/status
Content-Type: application/json

{
  "status": "In Progress"
}
```

#### Cancel Order
```http
POST /api/orders/123/cancel
Content-Type: application/json

{
  "reason": "Customer requested cancellation"
}
```

#### Get Order Statistics
```http
GET /api/orders/stats
```

### Health Check
```http
GET /health
```

## 🔒 Stock Safety Features

The Orders API implements comprehensive stock safety:

1. **Pre-order Validation**: Checks stock availability before processing
2. **Database Transactions**: Ensures atomic operations
3. **Stock Decrement**: Automatically reduces inventory on order creation
4. **Stock Restoration**: Restores inventory on order cancellation
5. **Real-time Validation**: Prevents overselling scenarios

## 📝 Sample cURL Commands

### Create Order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": 1,
    "employeeId": 2,
    "measurementId": 1,
    "items": [
      {
        "materialId": 1,
        "quantity": 2.0,
        "unitPrice": 100.0,
        "description": "Navy wool suit"
      }
    ],
    "notes": "Customer prefers slim fit"
  }'
```

### Get Orders
```bash
curl "http://localhost:3000/api/orders?status=Pending&page=1&limit=10"
```

### Get Order by ID
```bash
curl http://localhost:3000/api/orders/123
```

### Update Order Status
```bash
curl -X PATCH http://localhost:3000/api/orders/123/status \
  -H "Content-Type: application/json" \
  -d '{"status": "In Progress"}'
```

### Cancel Order
```bash
curl -X POST http://localhost:3000/api/orders/123/cancel \
  -H "Content-Type: application/json" \
  -d '{"reason": "Customer requested cancellation"}'
```

## 🧪 Testing

### Test Structure
- `orderService.test.js` - Core business logic tests
- Tests cover successful order creation and stock validation failures
- Mocked database operations for isolated testing

### Running Tests
```bash
# All tests
npm test

# Watch mode
npm run test:watch

# Specific test file
npm test -- orderService.test.js

# Coverage report
npm test -- --coverage
```

## 🐳 Docker Support

### Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### docker-compose.yml
```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: your_password
      MYSQL_DATABASE: Vonnys_Stitches_DB
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

  backend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DB_HOST=mysql
      - DB_USER=root
      - DB_PASSWORD=your_password
      - DB_NAME=Vonnys_Stitches_DB
    depends_on:
      - mysql

volumes:
  mysql_data:
```

## 🔧 Configuration

### Environment Variables
```bash
# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=Vonnys_Stitches_DB

# Server
PORT=3000
NODE_ENV=development

# Security
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Knex Configuration
- Development, test, and production environments
- Connection pooling
- Migration and seed directories

## 📊 Database Schema

The backend implements the complete Vonny's Stitches database schema:

- **Employees** - Staff management
- **Customers** - Customer information
- **Suppliers** - Material suppliers
- **Materials** - Inventory with stock tracking
- **Orders** - Order management
- **OrderItems** - Order line items
- **Measurements** - Customer measurements
- **OrderMeasurements** - Order-measurement links
- **Payments** - Payment tracking
- **Complaints** - Customer complaints
- **Deliveries** - Delivery management

## 🚨 Error Handling

- Comprehensive validation errors
- Stock insufficiency handling
- Database transaction rollbacks
- Graceful error responses
- Detailed logging

## 📈 Monitoring & Logging

- Winston-based logging
- Request/response logging
- Error tracking
- Performance monitoring
- Health check endpoints

## 🔐 Security Features

- Helmet security headers
- CORS configuration
- Rate limiting
- Input validation
- SQL injection prevention
- XSS protection

## 🚀 Deployment

### Production Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Configure production database
- [ ] Set secure environment variables
- [ ] Enable HTTPS
- [ ] Configure reverse proxy (nginx)
- [ ] Set up monitoring and logging
- [ ] Configure backup strategies

### PM2 Deployment
```bash
npm install -g pm2
pm2 start src/server.js --name "vonnys-backend"
pm2 save
pm2 startup
```

## 🤝 Contributing

1. Follow the existing code style
2. Add tests for new features
3. Update documentation
4. Ensure all tests pass

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:
1. Check the logs
2. Verify database connectivity
3. Review environment configuration
4. Check API documentation

## 🔄 Changelog

### v1.0.0
- Initial release
- Complete order management system
- Stock safety validation
- Comprehensive testing
- Production-ready configuration
