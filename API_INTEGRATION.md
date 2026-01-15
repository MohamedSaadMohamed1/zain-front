# API Integration Guide

This document outlines the expected API endpoints and request/response formats for the backend.

## Base Configuration

**Base URL**: Configure in `src/services/axios.ts`
```typescript
const API_BASE_URL = 'http://your-backend-url/api';
```

**Authentication**: JWT token sent in Authorization header
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### 1. Login
```
POST /auth/login
```

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response** (200):
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user",  // "user" | "trader" | "admin"
    "phone": "1234567890",
    "address": "123 Main St"
  },
  "token": "jwt-token-here"
}
```

---

### 2. Register
```
POST /auth/register
```

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "phone": "1234567890",      // optional
  "address": "123 Main St"    // optional
}
```

**Response** (201):
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user"
  },
  "token": "jwt-token-here"
}
```

**Note**: Only users can register. Traders are created by admins.

---

### 3. Get Current User
```
GET /auth/me
Headers: Authorization: Bearer <token>
```

**Response** (200):
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

---

## 📁 Category Endpoints

### 1. Get All Categories
```
GET /categories
```

**Response** (200):
```json
[
  {
    "id": "uuid",
    "name": "Phone Cases",
    "description": "Protective cases for phones",
    "imageUrl": "https://example.com/image.jpg",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### 2. Get Category by ID
```
GET /categories/:id
```

**Response** (200):
```json
{
  "id": "uuid",
  "name": "Phone Cases",
  "description": "Protective cases for phones"
}
```

---

### 3. Create Category (Admin Only)
```
POST /categories
Headers: Authorization: Bearer <admin-token>
```

**Request Body**:
```json
{
  "name": "Phone Cases",
  "description": "Protective cases",   // optional
  "imageUrl": "https://..."            // optional
}
```

**Response** (201):
```json
{
  "id": "uuid",
  "name": "Phone Cases",
  "description": "Protective cases"
}
```

---

### 4. Update Category (Admin Only)
```
PATCH /categories/:id
Headers: Authorization: Bearer <admin-token>
```

**Request Body**: (all fields optional)
```json
{
  "name": "Updated Name",
  "description": "Updated description"
}
```

---

### 5. Delete Category (Admin Only)
```
DELETE /categories/:id
Headers: Authorization: Bearer <admin-token>
```

**Response** (200/204): Empty or success message

---

## 📦 Product Endpoints

### 1. Get All Products
```
GET /products
```

**Response** (200):
```json
[
  {
    "id": "uuid",
    "name": "iPhone Case",
    "description": "Durable protective case",
    "price": 29.99,
    "stock": 100,
    "categoryId": "uuid",
    "category": {
      "id": "uuid",
      "name": "Phone Cases"
    },
    "traderId": "uuid",
    "trader": {
      "id": "uuid",
      "name": "John's Store"
    },
    "imageUrl": "https://...",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### 2. Get Product by ID
```
GET /products/:id
```

**Response** (200): Same as single product object above

---

### 3. Get Products by Category
```
GET /products/category/:categoryId
```

**Response** (200): Array of products

---

### 4. Get Trader's Products (Trader Only)
```
GET /products/trader/my-products
Headers: Authorization: Bearer <trader-token>
```

**Response** (200): Array of trader's products

---

### 5. Create Product (Trader Only)
```
POST /products
Headers: Authorization: Bearer <trader-token>
```

**Request Body**:
```json
{
  "name": "iPhone Case",
  "description": "Durable protective case",
  "price": 29.99,
  "stock": 100,
  "categoryId": "uuid",
  "imageUrl": "https://..."  // optional
}
```

**Response** (201): Created product object

---

### 6. Update Product (Trader Only)
```
PATCH /products/:id
Headers: Authorization: Bearer <trader-token>
```

**Request Body**: (all fields optional)
```json
{
  "name": "Updated Name",
  "price": 24.99,
  "stock": 50
}
```

**Response** (200): Updated product object

---

### 7. Delete Product (Trader Only)
```
DELETE /products/:id
Headers: Authorization: Bearer <trader-token>
```

**Response** (200/204): Empty or success message

---

## 🛒 Order Endpoints

### 1. Get User's Orders (User Only)
```
GET /orders/my-orders
Headers: Authorization: Bearer <user-token>
```

**Response** (200):
```json
[
  {
    "id": "uuid",
    "userId": "uuid",
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "items": [
      {
        "id": "uuid",
        "productId": "uuid",
        "product": {
          "id": "uuid",
          "name": "iPhone Case",
          "price": 29.99
        },
        "quantity": 2,
        "price": 29.99
      }
    ],
    "total": 59.98,
    "status": "pending",  // "pending" | "processing" | "shipped" | "delivered" | "cancelled"
    "shippingAddress": "123 Main St",
    "phone": "1234567890",
    "notes": "Please deliver before 5pm",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### 2. Get Trader's Orders (Trader Only)
```
GET /orders/trader/orders
Headers: Authorization: Bearer <trader-token>
```

**Response** (200): Array of orders containing trader's products

---

### 3. Get All Orders (Admin Only)
```
GET /orders
Headers: Authorization: Bearer <admin-token>
```

**Response** (200): Array of all orders

---

### 4. Get Order by ID
```
GET /orders/:id
Headers: Authorization: Bearer <token>
```

**Response** (200): Single order object (same structure as above)

---

### 5. Create Order (User Only)
```
POST /orders
Headers: Authorization: Bearer <user-token>
```

**Request Body**:
```json
{
  "items": [
    {
      "productId": "uuid",
      "quantity": 2
    }
  ],
  "shippingAddress": "123 Main St, City, State 12345",
  "phone": "1234567890",
  "notes": "Optional delivery instructions"
}
```

**Response** (201): Created order object

---

### 6. Update Order Status (Trader Only)
```
PATCH /orders/:id/status
Headers: Authorization: Bearer <trader-token>
```

**Request Body**:
```json
{
  "status": "processing"  // "pending" | "processing" | "shipped" | "delivered" | "cancelled"
}
```

**Response** (200): Updated order object

---

## 👥 Trader Endpoints (Admin Only)

### 1. Get All Traders
```
GET /traders
Headers: Authorization: Bearer <admin-token>
```

**Response** (200):
```json
[
  {
    "id": "uuid",
    "name": "John's Electronics",
    "email": "john@store.com",
    "phone": "1234567890",
    "role": "trader",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### 2. Create Trader
```
POST /traders
Headers: Authorization: Bearer <admin-token>
```

**Request Body**:
```json
{
  "name": "John's Electronics",
  "email": "john@store.com",
  "password": "secure-password",
  "phone": "1234567890"
}
```

**Response** (201): Created trader object

---

### 3. Toggle Trader Status
```
PATCH /traders/:id/toggle-status
Headers: Authorization: Bearer <admin-token>
```

**Response** (200): Updated trader object with toggled `isActive` status

---

## 🔒 Authorization Rules

### Public Endpoints
- `POST /auth/login`
- `POST /auth/register`
- `GET /categories`
- `GET /products`
- `GET /products/:id`
- `GET /products/category/:categoryId`

### User Role
- All public endpoints
- `GET /auth/me`
- `GET /orders/my-orders`
- `GET /orders/:id` (own orders)
- `POST /orders`

### Trader Role
- All public endpoints
- `GET /auth/me`
- `GET /products/trader/my-products`
- `POST /products`
- `PATCH /products/:id` (own products)
- `DELETE /products/:id` (own products)
- `GET /orders/trader/orders`
- `PATCH /orders/:id/status` (orders with their products)

### Admin Role
- All endpoints
- Full CRUD on categories
- Full CRUD on traders
- View all orders

---

## ⚠️ Error Responses

All error responses should follow this format:

```json
{
  "statusCode": 400,
  "message": "Error message here",
  "error": "Bad Request"
}
```

**Common Status Codes**:
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing/invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

---

## 🧪 Testing the Integration

### Using the App

1. **Start Backend**: Ensure your NestJS backend is running
2. **Configure URL**: Update `API_BASE_URL` in `src/services/axios.ts`
3. **Test Login**: Try logging in with existing credentials
4. **Check Network Tab**: Use React Native Debugger to inspect API calls

### Using Postman/Insomnia

1. Create requests for each endpoint
2. Test authentication flow
3. Verify token is included in protected routes
4. Check response formats match expected structure

---

## 🔍 Debugging Tips

### Network Issues
- Check backend is running: `curl http://localhost:3000/api`
- Verify CORS is enabled on backend
- For Android emulator, use `10.0.2.2` instead of `localhost`

### Authentication Issues
- Verify JWT token format in backend
- Check token expiration time
- Ensure token is stored correctly in Expo SecureStore

### Data Issues
- Verify response structure matches TypeScript types in `src/types/index.ts`
- Check for missing required fields
- Validate enum values (e.g., OrderStatus, UserRole)

---

## 📝 Notes for Backend Developers

1. **CORS**: Enable CORS for mobile app (expo://*)
2. **JWT**: Set appropriate expiration time
3. **File Upload**: Not implemented in current version (use URLs)
4. **Pagination**: Not implemented, consider adding for large datasets
5. **Validation**: Implement validation on all request bodies
6. **Relationships**: Ensure category and trader relationships are properly populated
7. **Soft Delete**: Consider soft delete for products/categories
8. **Transaction**: Wrap order creation in transaction for data consistency

---

## 🚀 Future API Enhancements

- [ ] Pagination for products and orders
- [ ] Search and filtering
- [ ] Image upload endpoints
- [ ] Rating and review endpoints
- [ ] Real-time order updates (WebSockets)
- [ ] Password reset flow
- [ ] Email verification
- [ ] Notification endpoints
- [ ] Analytics endpoints for admin

---

For more details, check the API service files in `src/services/api/`
