# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Backend URL

Open `src/services/axios.ts` and update line 5:
```typescript
const API_BASE_URL = 'http://YOUR_BACKEND_URL/api';
```

**Important**:
- For **iOS Simulator**: Use `http://localhost:3000/api` or your computer's IP
- For **Android Emulator**: Use `http://10.0.2.2:3000/api`
- For **Physical Device**: Use your computer's IP address (e.g., `http://192.168.1.100:3000/api`)

### Step 3: Start the App
```bash
npm start
```

Then press:
- `i` for iOS Simulator
- `a` for Android Emulator
- Scan QR code for physical device (Expo Go app required)

---

## 📱 Testing the App

### Test Accounts

#### 1. **User Account** (Customer)
**Registration**: Use the app's Register screen

**What to test**:
- ✅ Browse products
- ✅ Add items to cart
- ✅ Create order
- ✅ Track order status

#### 2. **Trader Account** (Seller)
**Note**: Cannot self-register. Must be created by Admin.

**What to test**:
- ✅ Add products
- ✅ Edit/delete products
- ✅ View orders
- ✅ Update order status

#### 3. **Admin Account**
**Note**: System-created account. Use backend setup credentials.

**What to test**:
- ✅ Create trader accounts
- ✅ Manage categories
- ✅ View all orders
- ✅ Activate/deactivate traders

---

## 🔑 Authentication Flow

### For Users
```
1. Open app → See Login screen
2. Tap "Register" → Fill form → Create account
3. Automatically logged in → See User Home screen
```

### For Traders
```
1. Admin creates trader account
2. Trader receives credentials
3. Login with email & password → See Trader Dashboard
```

### For Admins
```
1. Login with admin credentials → See Admin Dashboard
```

---

## 🎯 Key Features to Test

### User Features
1. **Browse Products**
   - Home screen shows categories
   - Tap category to filter products
   - Tap product for details

2. **Shopping Cart**
   - Add items from product details
   - View cart from home screen
   - Update quantities
   - Remove items

3. **Create Order**
   - Go to cart → Checkout
   - Enter shipping address
   - Place order
   - View in "My Orders"

4. **Track Order**
   - Go to "My Orders"
   - Tap any order
   - See order progress

### Trader Features
1. **Manage Products**
   - Dashboard → "My Products"
   - Tap "+" to add product
   - Tap product → Edit or Delete

2. **Handle Orders**
   - Dashboard → "Orders"
   - See all orders containing your products
   - Update order status (Pending → Processing → Shipped → Delivered)

### Admin Features
1. **Create Traders**
   - Dashboard → "Manage Traders"
   - Tap "Create New Trader"
   - Fill form → Create

2. **Manage Categories**
   - Dashboard → "Manage Categories"
   - Create or delete categories

3. **View Orders**
   - Dashboard → "All Orders"
   - See all platform orders

---

## 🔧 Common Issues & Solutions

### ❌ Issue: "Network Error"
**Solution**:
- Ensure backend is running
- Check API_BASE_URL configuration
- For Android: Use `10.0.2.2` instead of `localhost`

### ❌ Issue: "Cannot connect to Metro bundler"
**Solution**:
```bash
# Clear cache and restart
expo start -c
```

### ❌ Issue: "Token expired" or "Unauthorized"
**Solution**:
- Logout and login again
- Clear app data:
  - iOS: Delete app and reinstall
  - Android: Clear app data in settings

### ❌ Issue: White screen on launch
**Solution**:
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
expo start -c
```

---

## 📂 Project Structure Overview

```
src/
├── components/     # Reusable UI components
├── navigation/     # Navigation stacks
├── screens/        # App screens (auth, user, trader, admin)
├── services/       # API calls
├── store/          # Redux state management
├── types/          # TypeScript types
└── utils/          # Helper functions
```

---

## 🎨 UI Theme Colors

- **User**: Blue `#007AFF`
- **Trader**: Green `#28a745`
- **Admin**: Red `#dc3545`

Each role has its own color scheme for easy identification.

---

## 📝 Default Test Data

To test the app properly, ensure your backend has:

1. **At least 2-3 categories** (e.g., Cases, Chargers, Headphones)
2. **At least 5-10 products** across different categories
3. **1 Admin account** for platform management
4. **1-2 Trader accounts** for product management

---

## 🚦 Development Workflow

### Making Changes

1. **Edit files** in `src/` directory
2. **Save** → Metro bundler auto-reloads
3. **Test** changes on device/simulator

### Adding New Features

1. **Types**: Define in `src/types/index.ts`
2. **API**: Create service in `src/services/api/`
3. **State**: Create slice in `src/store/slices/`
4. **Screen**: Create component in `src/screens/`
5. **Navigation**: Add route in appropriate navigator

---

## 📚 Next Steps

- Read [README.md](README.md) for detailed documentation
- Check [FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md) for architecture
- Review TypeScript types in `src/types/index.ts`
- Explore Redux slices in `src/store/slices/`

---

## 🆘 Need Help?

- Check the [README.md](README.md) for full documentation
- Review [Troubleshooting section](README.md#troubleshooting)
- Create an issue in the repository

---

**Happy Coding! 🎉**
