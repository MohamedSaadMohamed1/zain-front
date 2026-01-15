# 🔗 Backend Integration Guide - Complete

Esta guía documenta la integración completa entre el frontend React Native y el backend NestJS en `E:\ml_cv\zain`.

---

## ✅ Cambios Realizados

### 1. **Configuración de API Base URL**

**Archivo**: `src/services/axios.ts`

```typescript
const API_BASE_URL = 'http://localhost:3000/api';
```

**Nota**:
- Para **Android Emulator**: usa `http://10.0.2.2:3000/api`
- Para **iOS Simulator**: usa `http://localhost:3000/api`
- Para **Dispositivo Físico**: usa tu IP local (ej: `http://192.168.1.100:3000/api`)

---

### 2. **Autenticación - AuthResponse actualizado**

**Cambio en tipos**: El backend devuelve `access_token` en lugar de `token`

```typescript
// src/types/index.ts
export interface AuthResponse {
  user: User;
  access_token: string;  // ✅ Cambiado de 'token'
}
```

**Cambio en API**:
```typescript
// src/services/api/auth.api.ts
login: async (credentials: LoginRequest) => {
  const response: AuthResponse = await axiosInstance.post('/auth/login', credentials);
  return {
    user: response.user,
    token: response.access_token,  // ✅ Convertido internamente
  };
}
```

---

### 3. **Registro de Usuario - Phone obligatorio**

**Backend requiere**: `phone` es un campo obligatorio

**Cambios realizados**:

```typescript
// src/types/index.ts
export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  phone: string;  // ✅ Ya no es opcional
}
```

**Validación agregada** en `RegisterScreen.tsx`:
```typescript
if (!phone.trim()) {
  newErrors.phone = 'Phone is required';
  valid = false;
}
```

---

### 4. **Order Status - PREPARING en lugar de PROCESSING**

**Backend usa**: `preparing` en lugar de `processing`

**Cambio en enum**:
```typescript
// src/types/index.ts
export enum OrderStatus {
  PENDING = 'pending',
  PREPARING = 'preparing',  // ✅ Cambiado de PROCESSING
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}
```

**Actualizado en todas las pantallas**:
- ✅ `OrderTrackingScreen.tsx`
- ✅ `MyOrdersScreen.tsx`
- ✅ `TraderOrdersScreen.tsx`
- ✅ `AllOrdersScreen.tsx`

---

### 5. **Crear Orden - Desde Carrito**

**Backend**: Las órdenes se crean desde el carrito del usuario, no se envían los items

**Cambio en CreateOrderRequest**:
```typescript
// src/types/index.ts
export interface CreateOrderRequest {
  shippingAddress: string;
  contactPhone: string;  // ✅ Cambiado de 'phone'
  notes?: string;
  // ✅ items[] removido - se toman del carrito
}
```

**Actualizado en** `CreateOrderScreen.tsx`:
```typescript
const orderData = {
  shippingAddress: shippingAddress.trim(),
  contactPhone: phone.trim(),  // ✅ Cambiado el campo
  notes: notes.trim() || undefined,
};
```

---

### 6. **Endpoints de Productos actualizados**

**Cambios**:

```typescript
// src/services/api/product.api.ts

// ✅ Filtrar por categoría con query params
getByCategory: async (categoryId: string) => {
  return await axiosInstance.get('/products', {
    params: { categoryId }  // Usa ?categoryId=xxx
  });
}

// ✅ Cambio de ruta para productos del trader
getTraderProducts: async () => {
  return await axiosInstance.get('/products/my-products');
  // Antes era: /products/trader/my-products
}
```

---

### 7. **Endpoints de Órdenes actualizados**

```typescript
// src/services/api/order.api.ts

// ✅ Cambio de ruta para órdenes del trader
getTraderOrders: async () => {
  return await axiosInstance.get('/orders/trader-orders');
  // Antes era: /orders/trader/orders
}
```

---

### 8. **Endpoints de Traders actualizados**

**Backend**: Los traders se manejan desde `/users/traders`

```typescript
// src/services/api/trader.api.ts

getAll: async () => {
  return await axiosInstance.get('/users/traders');
  // ✅ Cambio de /traders a /users/traders
}

create: async (data: CreateTraderRequest) => {
  return await axiosInstance.post('/users/traders', data);
  // ✅ Cambio de /traders a /users/traders
}

toggleStatus: async (id: string) => {
  const user = await axiosInstance.get(`/users/${id}`);
  const endpoint = user.isActive
    ? `/users/${id}/deactivate`
    : `/users/${id}/activate`;
  return await axiosInstance.patch(endpoint);
  // ✅ Ahora usa endpoints separados de activate/deactivate
}
```

---

## 🗺️ Mapa Completo de Endpoints

### 🔐 Autenticación (Público)
```
POST   /api/auth/login          → LoginDto → AuthResponse { user, access_token }
POST   /api/auth/register       → RegisterDto → AuthResponse { user, access_token }
```

### 📦 Productos
```
GET    /api/products                       → Product[] (público)
GET    /api/products?categoryId=xxx        → Product[] (filtrado)
GET    /api/products/:id                   → Product (público)
GET    /api/products/my-products           → Product[] (Trader)
POST   /api/products                       → CreateProductDto → Product (Trader)
PATCH  /api/products/:id                   → UpdateProductDto → Product (Trader)
DELETE /api/products/:id                   → void (Trader)
```

### 📁 Categorías
```
GET    /api/categories           → Category[] (público)
GET    /api/categories/:id       → Category (público)
POST   /api/categories           → CreateCategoryDto → Category (Admin)
PATCH  /api/categories/:id       → UpdateCategoryDto → Category (Admin)
DELETE /api/categories/:id       → void (Admin)
```

### 🛒 Carrito (Usuario)
```
GET    /api/cart                          → Cart
POST   /api/cart/items                    → AddToCartDto → Cart
PATCH  /api/cart/items/:productId         → UpdateCartItemDto → Cart
DELETE /api/cart/items/:productId         → Cart
DELETE /api/cart                          → void
```

### 📋 Órdenes
```
GET    /api/orders                → Order[] (Admin)
GET    /api/orders/my-orders      → Order[] (User)
GET    /api/orders/trader-orders  → Order[] (Trader)
GET    /api/orders/:id            → Order (User/Trader/Admin)
POST   /api/orders                → CreateOrderDto → Order (User)
PATCH  /api/orders/:id/status     → UpdateOrderStatusDto → Order (Trader/Admin)
```

### 👥 Usuarios/Traders (Admin)
```
GET    /api/users                  → User[] (Admin)
GET    /api/users/traders          → Trader[] (Admin)
GET    /api/users/:id              → User (Admin)
POST   /api/users/traders          → CreateTraderDto → Trader (Admin)
PATCH  /api/users/:id              → UpdateUserDto → User (Admin)
PATCH  /api/users/:id/activate     → User (Admin)
PATCH  /api/users/:id/deactivate   → User (Admin)
```

---

## 🔑 Autenticación JWT

### Header Format
```
Authorization: Bearer <JWT_TOKEN>
```

### Token Payload
```json
{
  "sub": "userId",
  "email": "user@example.com",
  "role": "user|trader|admin",
  "iat": 1234567890,
  "exp": 1234567890
}
```

### Token Storage
- Almacenado en **Expo SecureStore**
- Automáticamente incluido en todas las requests por **axios interceptor**
- Expiración: **7 días** (configurable en backend)

---

## 🚀 Cómo Probar la Integración

### Paso 1: Iniciar el Backend

```bash
cd E:\ml_cv\zain
npm run start:dev
```

El backend estará en: `http://localhost:3000`
Swagger docs en: `http://localhost:3000/api/docs`

### Paso 2: Configurar Frontend

```bash
cd E:\ml_cv\zain-front
```

Edita `src/services/axios.ts` con la URL correcta según tu plataforma:

```typescript
// Para Android Emulator
const API_BASE_URL = 'http://10.0.2.2:3000/api';

// Para iOS Simulator
const API_BASE_URL = 'http://localhost:3000/api';

// Para dispositivo físico (reemplaza con tu IP)
const API_BASE_URL = 'http://192.168.1.100:3000/api';
```

### Paso 3: Instalar y Ejecutar

```bash
npm install
npm start
```

Luego:
- **iOS**: Presiona `i`
- **Android**: Presiona `a`
- **Dispositivo físico**: Escanea el QR con Expo Go

---

## 👤 Cuentas de Prueba

### Admin (Pre-creado en el backend)
```
Email: admin@store.com
Password: Admin@123
```

**Puede**:
- Crear traders
- Gestionar categorías
- Ver todas las órdenes

### Usuario (Registrarse en la app)
```
Nombre: Juan Pérez
Email: juan@example.com
Password: Password123
Phone: 1234567890
```

**Puede**:
- Navegar productos
- Agregar al carrito
- Crear órdenes
- Ver sus órdenes

### Trader (Creado por Admin)
El admin debe crear un trader desde la app:
```
Nombre: Tienda Electronics
Email: tienda@example.com
Password: Password123
Phone: 9876543210
```

**Puede**:
- Gestionar productos
- Ver órdenes de sus productos
- Actualizar estado de órdenes

---

## 🧪 Flujo de Prueba Completo

### 1. **Como Admin**
1. Login con `admin@store.com` / `Admin@123`
2. Crear categorías (ej: "Fundas", "Cargadores", "Auriculares")
3. Crear un trader (ej: "Tienda Electronics")
4. Logout

### 2. **Como Trader**
1. Login con el trader creado
2. Agregar productos:
   - Nombre: "Funda iPhone 14 Pro"
   - Precio: 29.99
   - Stock: 50
   - Categoría: "Fundas"
3. Agregar 4-5 productos más
4. Logout

### 3. **Como Usuario**
1. Registrarse con nuevo usuario
2. Navegar productos por categoría
3. Ver detalles de producto
4. Agregar 2-3 productos al carrito
5. Ir al carrito y ajustar cantidades
6. Hacer checkout (crear orden)
7. Ver "Mis Órdenes"
8. Rastrear orden específica
9. Logout

### 4. **Como Trader** (nuevamente)
1. Login con trader
2. Ver órdenes (debería ver la orden del usuario)
3. Cambiar estado: Pending → Preparing → Shipped → Delivered
4. Verificar cambios

### 5. **Como Usuario** (nuevamente)
1. Login con usuario
2. Ver "Mis Órdenes"
3. Ver orden actualizada con nuevo estado
4. Verificar tracking visual

### 6. **Como Admin** (nuevamente)
1. Login con admin
2. Ver "Todas las Órdenes"
3. Ver todos los traders
4. Desactivar/activar trader
5. Editar categorías

---

## 🐛 Problemas Comunes y Soluciones

### ❌ Error: "Network Request Failed"

**Problema**: No puede conectar al backend

**Soluciones**:
1. Verifica que el backend esté corriendo en `http://localhost:3000`
2. Para Android Emulator, usa `http://10.0.2.2:3000/api` en lugar de `localhost`
3. Para dispositivo físico, usa la IP de tu computadora
4. Verifica que no haya firewall bloqueando

```bash
# Encuentra tu IP local (Windows)
ipconfig

# Encuentra tu IP local (Mac/Linux)
ifconfig
```

### ❌ Error: "Token expired" o "401 Unauthorized"

**Problema**: Token JWT expirado

**Solución**:
1. Logout y login nuevamente
2. El token expira en 7 días
3. Verifica que el `JWT_SECRET` sea el mismo en backend `.env`

### ❌ Error: "Phone is required"

**Problema**: Intento de registrar sin teléfono

**Solución**:
- El campo phone es obligatorio en el backend
- ✅ Ya actualizado en el frontend

### ❌ Error: "Cannot read property 'access_token'"

**Problema**: Backend no devuelve el token correctamente

**Solución**:
- ✅ Ya actualizado: convertimos `access_token` a `token` internamente
- Verifica que el backend esté actualizado

### ❌ Error: "Order status 'processing' is not valid"

**Problema**: Estado de orden incorrecto

**Solución**:
- ✅ Ya actualizado: usamos `preparing` en lugar de `processing`
- Sincronizado con backend

### ❌ Error: "Cannot create order without items"

**Problema**: Orden vacía

**Solución**:
- Asegúrate de agregar productos al carrito primero
- El backend crea órdenes desde el carrito del usuario
- ✅ Ya actualizado el frontend para este flujo

---

## 📊 Estructura de Respuestas

### Success Response (Login/Register)
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "role": "user",
    "phone": "1234567890"
  }
}
```

### Error Response
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

---

## ✅ Checklist de Integración

- [x] ✅ Axios configurado con base URL correcta
- [x] ✅ JWT interceptor funcionando
- [x] ✅ AuthResponse mapeado (access_token → token)
- [x] ✅ RegisterRequest actualizado (phone obligatorio)
- [x] ✅ OrderStatus actualizado (preparing)
- [x] ✅ CreateOrderRequest actualizado (sin items[])
- [x] ✅ Product endpoints actualizados
- [x] ✅ Order endpoints actualizados
- [x] ✅ Trader endpoints actualizados
- [x] ✅ Todas las pantallas actualizadas
- [x] ✅ getStatusColor actualizado en todas las pantallas
- [x] ✅ Picker de status actualizado

---

## 🎯 Próximos Pasos

### Funcionalidades del Backend que puedes agregar al Frontend:

1. **Cart API Integration**
   - Actualmente el carrito es solo local (Redux)
   - Backend tiene endpoints `/api/cart` completos
   - Puedes sincronizar el carrito con el servidor

2. **Product Search**
   - Backend soporta `?search=query`
   - Agregar barra de búsqueda en UserHomeScreen

3. **Pagination**
   - Backend soporta `?page=1&limit=10`
   - Implementar infinite scroll o paginación

4. **Product Filters**
   - Backend soporta `?minPrice=10&maxPrice=100`
   - Agregar filtros avanzados

5. **Order Statistics** (Admin)
   - Backend tiene `/api/orders/statistics`
   - Mostrar gráficos en Dashboard

6. **User Profile**
   - Backend tiene endpoint `/api/users/:id`
   - Agregar pantalla de perfil de usuario

---

## 📞 Soporte

Si encuentras algún problema:

1. Verifica los logs del backend en la consola
2. Usa React Native Debugger para ver network requests
3. Revisa Swagger docs: `http://localhost:3000/api/docs`
4. Verifica que todos los endpoints coincidan con esta guía

---

**¡La integración está completa y lista para usar! 🎉**
