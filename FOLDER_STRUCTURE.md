# Folder Structure

```
zain-front/
│
├── 📄 App.tsx                          # Root component with Redux Provider
├── 📄 app.json                         # Expo configuration
├── 📄 package.json                     # Dependencies and scripts
├── 📄 tsconfig.json                    # TypeScript configuration
├── 📄 babel.config.js                  # Babel configuration with path aliases
├── 📄 metro.config.js                  # Metro bundler configuration
├── 📄 .env.example                     # Environment variables template
├── 📄 .gitignore                       # Git ignore rules
├── 📄 README.md                        # Main documentation
│
└── 📁 src/
    │
    ├── 📁 components/
    │   └── 📁 shared/                  # Reusable UI components
    │       ├── Button.tsx              # Custom button component
    │       ├── Card.tsx                # Card container component
    │       ├── ErrorMessage.tsx        # Error display component
    │       ├── Input.tsx               # Custom input component
    │       ├── LoadingSpinner.tsx      # Loading indicator
    │       └── index.ts                # Barrel export
    │
    ├── 📁 navigation/                  # Navigation configuration
    │   ├── AdminNavigator.tsx          # Admin role navigation stack
    │   ├── AuthNavigator.tsx           # Authentication navigation stack
    │   ├── RootNavigator.tsx           # Root navigation with role-based routing
    │   ├── TraderNavigator.tsx         # Trader role navigation stack
    │   └── UserNavigator.tsx           # User role navigation stack
    │
    ├── 📁 screens/
    │   │
    │   ├── 📁 admin/                   # Admin role screens
    │   │   ├── AllOrdersScreen.tsx     # View all platform orders
    │   │   ├── CreateTraderScreen.tsx  # Create new trader account
    │   │   ├── DashboardScreen.tsx     # Admin dashboard home
    │   │   ├── ManageCategoriesScreen.tsx  # CRUD categories
    │   │   └── ManageTradersScreen.tsx     # View/manage traders
    │   │
    │   ├── 📁 auth/                    # Authentication screens
    │   │   ├── LoginScreen.tsx         # Login form
    │   │   └── RegisterScreen.tsx      # User registration form
    │   │
    │   ├── 📁 trader/                  # Trader role screens
    │   │   ├── AddProductScreen.tsx    # Create new product
    │   │   ├── EditProductScreen.tsx   # Edit existing product
    │   │   ├── MyProductsScreen.tsx    # View trader's products
    │   │   ├── TraderHomeScreen.tsx    # Trader dashboard home
    │   │   └── TraderOrdersScreen.tsx  # View/manage orders
    │   │
    │   └── 📁 user/                    # User role screens
    │       ├── CartScreen.tsx          # Shopping cart
    │       ├── CreateOrderScreen.tsx   # Checkout form
    │       ├── MyOrdersScreen.tsx      # User's order history
    │       ├── OrderTrackingScreen.tsx # Track single order
    │       ├── ProductDetailsScreen.tsx # Product detail view
    │       └── UserHomeScreen.tsx      # User home with products
    │
    ├── 📁 services/
    │   │
    │   ├── 📁 api/                     # API service layer
    │   │   ├── auth.api.ts             # Authentication API calls
    │   │   ├── category.api.ts         # Category API calls
    │   │   ├── index.ts                # Barrel export
    │   │   ├── order.api.ts            # Order API calls
    │   │   ├── product.api.ts          # Product API calls
    │   │   └── trader.api.ts           # Trader API calls
    │   │
    │   └── axios.ts                    # Axios instance with interceptors
    │
    ├── 📁 store/                       # Redux store configuration
    │   │
    │   ├── 📁 slices/                  # Redux slices
    │   │   ├── authSlice.ts            # Authentication state
    │   │   ├── cartSlice.ts            # Shopping cart state
    │   │   ├── categorySlice.ts        # Categories state
    │   │   ├── orderSlice.ts           # Orders state
    │   │   ├── productSlice.ts         # Products state
    │   │   └── traderSlice.ts          # Traders state
    │   │
    │   ├── hooks.ts                    # Typed Redux hooks (useAppDispatch, useAppSelector)
    │   └── index.ts                    # Store configuration and export
    │
    ├── 📁 types/
    │   └── index.ts                    # TypeScript type definitions
    │
    └── 📁 utils/
        ├── storage.ts                  # Secure storage utilities (JWT tokens)
        └── toast.ts                    # Toast notification helpers
```

## Key Files Explanation

### Root Level

- **App.tsx**: Entry point, wraps app with Redux Provider and Navigation
- **package.json**: All dependencies including React Native, Redux, Axios, etc.
- **tsconfig.json**: TypeScript configuration with path aliases
- **babel.config.js**: Babel configuration for module resolution

### Components

- **Shared Components**: Reusable UI components used across all screens
  - Button, Card, Input, LoadingSpinner, ErrorMessage

### Navigation

- **RootNavigator**: Main navigation controller with role-based routing
- **AuthNavigator**: Login/Register flow for unauthenticated users
- **UserNavigator**: Shopping flow for customers
- **TraderNavigator**: Product management flow for sellers
- **AdminNavigator**: Administrative flow for platform management

### Screens

Organized by user role:
- **auth/**: Login and registration
- **user/**: Shopping, cart, and order management
- **trader/**: Product and order management
- **admin/**: Platform administration

### Services

- **axios.ts**: Configured Axios instance with JWT token interceptor
- **api/**: Modular API services for each resource type

### Store (Redux)

- **slices/**: Redux Toolkit slices for state management
- **hooks.ts**: Typed Redux hooks for TypeScript support
- **index.ts**: Combined store configuration

### Types

- Complete TypeScript definitions for all entities, API requests/responses, and navigation

### Utils

- **storage.ts**: Secure token storage using Expo SecureStore
- **toast.ts**: Helper functions for toast notifications

## Architecture Highlights

✅ **Type-Safe**: Full TypeScript coverage
✅ **Modular**: Organized by feature and role
✅ **Scalable**: Easy to add new features
✅ **Maintainable**: Clear separation of concerns
✅ **Secure**: JWT token management with secure storage
✅ **User-Friendly**: Loading states, error handling, and toast messages
✅ **Role-Based**: Separate navigation flows for each user type
