# Think Educational Publishing E-commerce - API Contracts

## Overview
This document outlines the API contracts for integrating the frontend with the backend for the Think Educational Publishing e-commerce platform.

## Current Implementation Status
**Frontend**: ✅ Complete with mock data
**Backend**: ⏳ Pending implementation

---

## Mock Data Location
All mock data is currently stored in: `/app/frontend/src/mock.js`

### Mock Data Structures:
1. **Products** - Educational workbooks with details
2. **Grades** - Grade levels (KG, Skill 1-5, Skill 6-8, Skill 9-10)
3. **Subjects** - Subject categories
4. **Testimonials** - Customer reviews
5. **Pedagogy Benefits** - Educational approach details

---

## Required Backend API Endpoints

### 1. Products API

#### GET /api/products
**Purpose**: Retrieve all products with optional filters
**Query Parameters**:
- `grade` (optional): Filter by grade level
- `subject` (optional): Filter by subject
- `bestseller` (optional): Filter bestsellers only

**Response**:
```json
{
  "products": [
    {
      "id": 1,
      "title": "English Mastery Workbook",
      "subject": "english",
      "grade": "skill-1-5",
      "price": 299,
      "originalPrice": 399,
      "description": "Short description",
      "longDescription": "Detailed description",
      "image": "image_url",
      "features": ["feature1", "feature2"],
      "rating": 4.8,
      "reviews": 124,
      "inStock": true,
      "bestseller": true
    }
  ]
}
```

#### GET /api/products/:id
**Purpose**: Get single product details
**Response**: Single product object

---

### 2. Cart Management (Client-side)
**Current Implementation**: Cart is managed in browser localStorage via React Context
**No backend needed** for cart in initial version

---

### 3. Orders API

#### POST /api/orders
**Purpose**: Create new order
**Request Body**:
```json
{
  "customerInfo": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+919876543210",
    "address": "123 Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "price": 299
    }
  ],
  "paymentMethod": "cod",
  "subtotal": 598,
  "shippingCost": 50,
  "total": 648
}
```

**Response**:
```json
{
  "orderId": "THINK-12345678",
  "status": "confirmed",
  "message": "Order placed successfully"
}
```

#### GET /api/orders/:orderId
**Purpose**: Get order details
**Response**: Order object with status

---

### 4. Contact Form API

#### POST /api/contact
**Purpose**: Submit contact form
**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry about books",
  "message": "Message content"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Message received. We'll get back to you within 24 hours."
}
```

---

### 5. Grades & Subjects (Reference Data)

#### GET /api/grades
**Purpose**: Get all grade levels
**Response**:
```json
{
  "grades": [
    {
      "id": "kg",
      "name": "KG",
      "label": "Foundation Level"
    }
  ]
}
```

#### GET /api/subjects
**Purpose**: Get all subjects
**Response**:
```json
{
  "subjects": [
    {
      "id": "english",
      "name": "English"
    }
  ]
}
```

---

## Database Collections Required

### 1. Products Collection
```javascript
{
  _id: ObjectId,
  title: String,
  subject: String,
  grade: String,
  price: Number,
  originalPrice: Number,
  description: String,
  longDescription: String,
  image: String,
  features: [String],
  rating: Number,
  reviews: Number,
  inStock: Boolean,
  bestseller: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. Orders Collection
```javascript
{
  _id: ObjectId,
  orderId: String, // e.g., "THINK-12345678"
  customerInfo: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    pincode: String
  },
  items: [{
    productId: ObjectId,
    title: String,
    quantity: Number,
    price: Number
  }],
  paymentMethod: String, // "cod", "card", "upi"
  subtotal: Number,
  shippingCost: Number,
  total: Number,
  status: String, // "pending", "confirmed", "shipped", "delivered"
  createdAt: Date,
  updatedAt: Date
}
```

### 3. Contact Messages Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  status: String, // "new", "read", "responded"
  createdAt: Date
}
```

### 4. Grades Collection (Reference)
```javascript
{
  _id: ObjectId,
  id: String,
  name: String,
  label: String,
  order: Number
}
```

### 5. Subjects Collection (Reference)
```javascript
{
  _id: ObjectId,
  id: String,
  name: String,
  icon: String
}
```

---

## Frontend Integration Steps

### Step 1: Replace Mock Data Imports
Replace mock data imports with API calls in:
- `/app/frontend/src/pages/Home.js`
- `/app/frontend/src/pages/Shop.js`
- `/app/frontend/src/pages/ProductDetail.js`

### Step 2: Create API Service
Create `/app/frontend/src/services/api.js`:
```javascript
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const api = {
  // Products
  getProducts: (params) => axios.get(`${API}/products`, { params }),
  getProduct: (id) => axios.get(`${API}/products/${id}`),
  
  // Orders
  createOrder: (data) => axios.post(`${API}/orders`, data),
  getOrder: (orderId) => axios.get(`${API}/orders/${orderId}`),
  
  // Contact
  submitContact: (data) => axios.post(`${API}/contact`, data),
  
  // Reference Data
  getGrades: () => axios.get(`${API}/grades`),
  getSubjects: () => axios.get(`${API}/subjects`)
};
```

### Step 3: Update Components to Use API
Replace direct imports from `mock.js` with API calls using React hooks (useState, useEffect)

---

## Testing Checklist

### Backend Testing:
- [ ] All products retrieved successfully
- [ ] Product filtering by grade works
- [ ] Product filtering by subject works
- [ ] Single product details retrieved
- [ ] Order creation works
- [ ] Order ID generation is unique
- [ ] Contact form submission works
- [ ] Reference data (grades, subjects) retrieved

### Frontend Integration Testing:
- [ ] Homepage loads products from API
- [ ] Shop page filters work with API
- [ ] Product detail page loads from API
- [ ] Checkout creates order via API
- [ ] Contact form submits via API
- [ ] Error handling for failed API calls
- [ ] Loading states during API calls

---

## Error Handling

### Standard Error Response:
```json
{
  "error": true,
  "message": "Error description",
  "code": "ERROR_CODE"
}
```

### HTTP Status Codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 404: Not Found
- 500: Internal Server Error

---

## Payment Integration (Future)

### Mock Payment (Current):
- COD (Cash on Delivery) - No payment gateway
- Card/UPI - Mock confirmation

### Real Payment (Future Implementation):
- Razorpay integration for Indian payments
- Stripe integration for international payments

---

## Notes for Backend Implementation

1. **Seed Database**: Use mock.js data to seed initial products, grades, and subjects
2. **Image URLs**: Currently using Unsplash placeholder images - replace with actual product images
3. **Order ID Generation**: Format "THINK-{timestamp}" for unique order IDs
4. **Email Notifications**: Add email service for order confirmation and contact form responses
5. **Admin Panel**: Future requirement for managing products and orders
6. **Authentication**: Not required for MVP (guest checkout)
7. **Inventory Management**: Track stock levels for products

---

## Backend Development Priority

1. **High Priority** (Core E-commerce):
   - Products API (GET all, GET by ID, with filters)
   - Orders API (POST create order)
   
2. **Medium Priority** (User Experience):
   - Contact Form API
   - Reference Data APIs (grades, subjects)

3. **Low Priority** (Enhancement):
   - Order tracking (GET order by ID)
   - Product reviews
   - Bestseller auto-calculation

---

## Deployment Notes

### Environment Variables:
- `MONGO_URL`: MongoDB connection string
- `DB_NAME`: Database name
- `PORT`: Backend port (8001)

### Frontend Environment:
- `REACT_APP_BACKEND_URL`: Backend URL (already configured)
