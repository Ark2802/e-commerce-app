# E-Commerce App with Next.js App Router

A modern e-commerce application built with Next.js 15 App Router, demonstrating various rendering strategies, server actions, and best practices for building production-ready applications.

## 🚀 Features

- **Modern UI/UX**: Clean, responsive design with Tailwind CSS
- **Multiple Rendering Strategies**: SSG, SSR, ISR, and CSR implemented appropriately
- **Cart Management**: Full cart functionality with JSON Server backend
- **Server Actions**: Modern Next.js server actions with revalidation
- **Responsive Design**: Mobile-first approach with collapsible sidebars
- **Type Safety**: Built with JavaScript (can be easily migrated to TypeScript)

## 📋 Requirements Met

### Layout & Navigation

- ✅ Consistent layout with Header/Navbar, Footer, and Sidebar
- ✅ Logo and navigation links (Home, Products, Cart)
- ✅ Products page has additional filter/sort sidebar
- ✅ Responsive design with mobile-friendly navigation

### Data & Backend

- ✅ JSON Server with 10 products and cart storage
- ✅ Product fields: id, name, price, image, category, rating, description, stock
- ✅ Cart items: productId, quantity, price, name, image

### Pages & Rendering Strategies

#### Home Page (`/`)

- **Rendering**: Static Site Generation (SSG) with Incremental Static Regeneration (ISR)
- **Revalidation**: Every hour (3600 seconds)
- **Features**: Hero section, featured products, company benefits
- **Why SSG**: Content is mostly static, perfect for fast loading and SEO

#### Products Page (`/products`)

- **Rendering**: Server-Side Rendering (SSR)
- **Features**: All products listing, filter/sort sidebar (UI-only)
- **Layout**: Additional sidebar with filters for desktop
- **Why SSR**: Fresh product data on each request, good for inventory updates

#### Cart Page (`/cart`)

- **Rendering**: Server-Side Rendering (SSR)
- **Features**: Cart items display, quantity management, remove items, order summary
- **Why SSR**: Always shows latest cart state, critical for e-commerce

### Functionality

- ✅ Add to Cart with server actions and revalidation
- ✅ Remove from Cart with optimistic updates
- ✅ Update quantities with server actions
- ✅ Navigation using Next.js `next/navigation`
- ✅ Path and tag revalidation using `revalidatePath` and `revalidateTag`

## 🛠 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **Icons**: Heroicons React
- **Backend**: JSON Server (mock API)
- **State Management**: Server Actions + React Server Components
- **Deployment Ready**: Optimized for Vercel/Netlify

## 📦 Installation & Setup

1. **Clone and Navigate**

   ```bash
   cd e-commerce-app
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Start JSON Server** (Required for data)

   ```bash
   npm run json-server
   ```

   This starts the JSON server on `http://localhost:3001`

4. **Start Development Server**

   ```bash
   npm run dev
   ```

   This starts Next.js on `http://localhost:3000`

5. **Open Your Browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
src/
├── app/
│   ├── actions/
│   │   └── cart.js                 # Server actions for cart operations
│   ├── cart/
│   │   └── page.js                 # Cart page (SSR)
│   ├── products/
│   │   ├── layout.js              # Products layout with filter sidebar
│   │   └── page.js                # Products page (SSR)
│   ├── globals.css                # Global styles with Tailwind
│   ├── layout.js                  # Root layout
│   └── page.js                    # Home page (SSG with ISR)
├── components/
│   ├── CartItem.js                # Cart item component
│   ├── Footer.js                  # Footer component
│   ├── Navbar.js                  # Navigation component
│   ├── ProductCard.js             # Product card component
│   └── Sidebar.js                 # Sidebar with navigation and filters
└── lib/
    └── api.js                     # API utilities for JSON server
db.json                            # JSON server database
```

## 🔄 Rendering Strategies Explained

### 1. Static Site Generation (SSG) with ISR

**Used in**: Home page (`/`)

- Pre-builds page at build time
- Revalidates every hour to update featured products
- Perfect for marketing content that doesn't change frequently
- Best performance and SEO

### 2. Server-Side Rendering (SSR)

**Used in**: Products page (`/products`) and Cart page (`/cart`)

- Renders on each request
- Always shows fresh data
- Good for dynamic content that changes frequently
- Products: Ensures inventory is always current
- Cart: Critical for accurate cart state

### 3. Client-Side Rendering (CSR)

**Used in**: Interactive components (buttons, form handlers)

- Used sparingly for user interactions
- Combined with server actions for optimal UX

## ⚡ Server Actions & Revalidation

The app uses Next.js server actions for cart operations:

- **`addToCartAction`**: Adds products to cart
- **`removeFromCartAction`**: Removes items from cart
- **`updateCartQuantityAction`**: Updates item quantities

Each action includes:

- `revalidatePath()` for immediate UI updates
- `revalidateTag()` for cache invalidation
- Error handling and loading states

## 📱 Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Breakpoints**:
  - `sm`: 640px+ (2-column products)
  - `md`: 768px+ (sidebar visible, 3-column products)
  - `lg`: 1024px+ (filter sidebar, 4-column products)
  - `xl`: 1280px+ (optimal desktop layout)

## 🎨 Design Features

- **Hero Section**: Gradient background with call-to-action
- **Product Cards**: Hover effects, star ratings, responsive design
- **Cart Management**: Quantity controls, remove buttons, order summary
- **Filter Sidebar**: Category filters, price range, sort options (UI-only)
- **Empty States**: Helpful messages when cart or products are empty

## 🚀 Performance Optimizations

- **Image Optimization**: Ready for Next.js Image component
- **Code Splitting**: Automatic with App Router
- **Caching**: Strategic use of revalidation
- **Bundle Size**: Optimized imports and components

## 🔧 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run json-server  # Start JSON server on port 3001
```

## 📈 Future Enhancements

- **Authentication**: User login/signup
- **Search**: Product search functionality
- **Filtering**: Make sidebar filters functional
- **Payment**: Integration with payment providers
- **Admin Panel**: Product management interface
- **Reviews**: Customer review system
- **Wishlist**: Save products for later

## 🐛 Troubleshooting

1. **Products not loading**: Make sure JSON server is running on port 3001
2. **Cart not working**: Ensure both Next.js and JSON server are running
3. **Styling issues**: Check if Tailwind CSS is properly configured
4. **Server actions failing**: Verify JSON server is accessible

## 📸 Demo Screenshots

The application includes:

- Responsive home page with hero section and featured products
- Products page with comprehensive product listing
- Fully functional cart with quantity management
- Mobile-friendly navigation and layouts

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is built for educational purposes and demonstrates modern Next.js best practices.

---

**Built with ❤️ using Next.js 15, Tailwind CSS, and modern web technologies.**
