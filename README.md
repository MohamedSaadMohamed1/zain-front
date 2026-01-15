# Mobile Accessories Store - React Native App

A complete mobile application for a mobile accessories store with role-based access control for Users, Traders, and Admins.

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Secure token storage with Expo SecureStore
- Auto-login on app launch
- Role-based navigation

### User Features
- Browse products by categories
- View product details
- Add products to cart
- Manage cart (update quantity, remove items)
- Create orders (no payment integration)
- View order history
- Track order status

### Trader Features
- View and manage products
- Add new products
- Edit existing products
- Delete products
- View and manage orders
- Update order status

### Admin Features
- Dashboard overview
- Create and manage trader accounts
- Activate/deactivate traders
- Create and manage product categories
- View all orders across the platform

## Tech Stack

- **React Native** - Mobile framework
- **TypeScript** - Type safety
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **Redux Toolkit** - State management
- **Axios** - HTTP client
- **Expo SecureStore** - Secure token storage
- **React Native Toast Message** - Toast notifications

## Project Structure

```
zain-front/
├── App.tsx                      # Root component
├── app.json                     # Expo configuration
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript configuration
├── babel.config.js              # Babel configuration
├── metro.config.js              # Metro bundler configuration
├── .env.example                 # Environment variables template
├── src/
│   ├── components/
│   │   └── shared/              # Reusable components
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── ErrorMessage.tsx
│   │       ├── Input.tsx
│   │       ├── LoadingSpinner.tsx
│   │       └── index.ts
│   ├── navigation/              # Navigation setup
│   │   ├── AdminNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   ├── RootNavigator.tsx
│   │   ├── TraderNavigator.tsx
│   │   └── UserNavigator.tsx
│   ├── screens/
│   │   ├── admin/               # Admin screens
│   │   │   ├── AllOrdersScreen.tsx
│   │   │   ├── CreateTraderScreen.tsx
│   │   │   ├── DashboardScreen.tsx
│   │   │   ├── ManageCategoriesScreen.tsx
│   │   │   └── ManageTradersScreen.tsx
│   │   ├── auth/                # Authentication screens
│   │   │   ├── LoginScreen.tsx
│   │   │   └── RegisterScreen.tsx
│   │   ├── trader/              # Trader screens
│   │   │   ├── AddProductScreen.tsx
│   │   │   ├── EditProductScreen.tsx
│   │   │   ├── MyProductsScreen.tsx
│   │   │   ├── TraderHomeScreen.tsx
│   │   │   └── TraderOrdersScreen.tsx
│   │   └── user/                # User screens
│   │       ├── CartScreen.tsx
│   │       ├── CreateOrderScreen.tsx
│   │       ├── MyOrdersScreen.tsx
│   │       ├── OrderTrackingScreen.tsx
│   │       ├── ProductDetailsScreen.tsx
│   │       └── UserHomeScreen.tsx
│   ├── services/
│   │   ├── api/                 # API service modules
│   │   │   ├── auth.api.ts
│   │   │   ├── category.api.ts
│   │   │   ├── index.ts
│   │   │   ├── order.api.ts
│   │   │   ├── product.api.ts
│   │   │   └── trader.api.ts
│   │   └── axios.ts             # Axios configuration
│   ├── store/
│   │   ├── slices/              # Redux slices
│   │   │   ├── authSlice.ts
│   │   │   ├── cartSlice.ts
│   │   │   ├── categorySlice.ts
│   │   │   ├── orderSlice.ts
│   │   │   ├── productSlice.ts
│   │   │   └── traderSlice.ts
│   │   ├── hooks.ts             # Typed Redux hooks
│   │   └── index.ts             # Store configuration
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   └── utils/
│       ├── storage.ts           # Secure storage utilities
│       └── toast.ts             # Toast message utilities
```

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (or physical device)

### Steps

1. **Clone the repository**
   ```bash
   cd zain-front
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and update the backend API URL:
   ```
   API_BASE_URL=http://YOUR_BACKEND_URL/api
   ```

4. **Update API base URL**

   Open [src/services/axios.ts](src/services/axios.ts#L5) and update the `API_BASE_URL`:
   ```typescript
   const API_BASE_URL = 'http://YOUR_BACKEND_URL/api';
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Run on device/simulator**

   - For iOS: Press `i` or run `npm run ios`
   - For Android: Press `a` or run `npm run android`
   - Scan QR code with Expo Go app on physical device

## Backend Integration

This app requires a NestJS backend API. Make sure your backend is running and accessible before launching the app.

### Expected API Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

#### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (Admin)
- `PATCH /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:categoryId` - Get products by category
- `GET /api/products/trader/my-products` - Get trader's products (Trader)
- `POST /api/products` - Create product (Trader)
- `PATCH /api/products/:id` - Update product (Trader)
- `DELETE /api/products/:id` - Delete product (Trader)

#### Orders
- `GET /api/orders/my-orders` - Get user's orders (User)
- `GET /api/orders/trader/orders` - Get trader's orders (Trader)
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order (User)
- `PATCH /api/orders/:id/status` - Update order status (Trader)

#### Traders
- `GET /api/traders` - Get all traders (Admin)
- `POST /api/traders` - Create trader (Admin)
- `PATCH /api/traders/:id/toggle-status` - Toggle trader status (Admin)

## User Roles & Access

### User (Customer)
- Can register and login
- Browse and purchase products
- Manage shopping cart
- Create and track orders

### Trader (Seller)
- Cannot self-register (created by Admin only)
- Login with credentials provided by Admin
- Manage own products (CRUD operations)
- View and update orders for their products

### Admin
- Cannot self-register (system-created)
- Login with admin credentials
- Create and manage trader accounts
- Manage product categories
- View all orders across the platform

## State Management

The app uses Redux Toolkit for state management with the following slices:

- **authSlice** - Authentication state (user, token, loading)
- **categorySlice** - Categories state
- **productSlice** - Products state
- **cartSlice** - Shopping cart state (client-side only)
- **orderSlice** - Orders state
- **traderSlice** - Traders state (Admin only)

## Navigation Flow

```
App Launch
    ↓
Load User (Check Token)
    ↓
├─ Not Authenticated → Auth Stack (Login/Register)
│
└─ Authenticated
    ├─ User Role → User Stack (Home, Products, Cart, Orders)
    ├─ Trader Role → Trader Stack (Dashboard, Products, Orders)
    └─ Admin Role → Admin Stack (Dashboard, Traders, Categories, Orders)
```

## Security

- JWT tokens stored securely using Expo SecureStore
- Auto-login with stored token
- Axios interceptors for automatic token attachment
- Role-based access control on frontend and backend
- Input validation on all forms
- Secure password handling

## UI/UX Features

- Clean and intuitive interface
- Loading states for all async operations
- Error handling with retry options
- Toast notifications for user feedback
- Pull-to-refresh on list screens
- Form validation with error messages
- Role-specific color themes:
  - User: Blue (#007AFF)
  - Trader: Green (#28a745)
  - Admin: Red (#dc3545)

## Customization

### Updating API Base URL

Edit [src/services/axios.ts](src/services/axios.ts#L5):
```typescript
const API_BASE_URL = 'http://your-backend-url/api';
```

### Changing Theme Colors

Update colors in respective screen StyleSheets:
- User screens: `#007AFF`
- Trader screens: `#28a745`
- Admin screens: `#dc3545`

### Adding New Features

1. Define types in [src/types/index.ts](src/types/index.ts)
2. Create API service in `src/services/api/`
3. Create Redux slice in `src/store/slices/`
4. Create screen component in `src/screens/`
5. Add route in appropriate navigator

## Troubleshooting

### Common Issues

**Issue: Cannot connect to backend**
- Ensure backend is running
- Check API_BASE_URL in axios.ts
- For Android emulator: Use `10.0.2.2` instead of `localhost`
- For iOS simulator: Use `localhost` or computer's IP address

**Issue: Token not persisting**
- Clear app data and reinstall
- Check Expo SecureStore permissions

**Issue: Navigation not working**
- Ensure React Navigation dependencies are installed
- Clear Metro bundler cache: `expo start -c`

## Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser

## Testing

### Test User Accounts

Create test accounts through your backend or use these roles:

1. **User Account**
   - Register through the app
   - Test: Browse products, add to cart, create orders

2. **Trader Account**
   - Created by Admin only
   - Test: Manage products, view orders, update status

3. **Admin Account**
   - System-created
   - Test: Create traders, manage categories, view all orders

## Future Enhancements

- [ ] Payment gateway integration
- [ ] Push notifications for order updates
- [ ] Product image upload
- [ ] Advanced search and filters
- [ ] Order history export
- [ ] Rating and review system
- [ ] In-app chat between user and trader
- [ ] Analytics dashboard for admin
- [ ] Multi-language support
- [ ] Dark mode

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Create an issue in the repository
- Contact the development team

## Acknowledgments

- Built with React Native and Expo
- State management by Redux Toolkit
- Navigation by React Navigation
- UI inspired by modern e-commerce apps
