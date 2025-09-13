import { getFeaturedProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

// This page uses Static Site Generation (SSG) with ISR
export const revalidate = 3600; // Revalidate every hour

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      {/* Hero Section */}
      <section className="gradient-hero rounded-xl text-white p-8 md:p-12 mb-12 shadow-2xl">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Welcome to E-Shop
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-8 opacity-95 leading-relaxed">
            Discover amazing products at unbeatable prices
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a
              href="/products"
              className="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform transition-all duration-300 text-center"
            >
              🛍️ Shop Now
            </a>
            <a
              href="/about"
              className="border-3 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300 text-center backdrop-blur-sm"
            >
              📖 Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="mb-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              ⭐ Featured Products
            </h2>
            <p className="text-gray-600 text-lg">Handpicked just for you</p>
          </div>
          <a
            href="/products"
            className="text-blue-600 hover:text-blue-800 font-bold text-lg mt-4 sm:mt-0 hover:underline transition-all duration-300"
          >
            View All Products →
          </a>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-xl">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-gray-500 text-xl mb-2">
              No featured products available
            </p>
            <p className="text-gray-400 text-lg">
              Please start the JSON server to load products
            </p>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg max-w-md mx-auto">
              <p className="text-blue-700 font-medium">
                Run:{" "}
                <code className="bg-blue-100 px-3 py-1 rounded font-mono text-sm">
                  npm run json-server
                </code>
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="text-center p-8 bg-white rounded-xl shadow-lg card-hover border border-gray-100">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-900">
            🚚 Free Shipping
          </h3>
          <p className="text-gray-600 text-lg leading-relaxed">
            Free shipping on orders over ₹999
          </p>
        </div>

        <div className="text-center p-8 bg-white rounded-xl shadow-lg card-hover border border-gray-100">
          <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-900">
            ✅ Quality Guarantee
          </h3>
          <p className="text-gray-600 text-lg leading-relaxed">
            100% quality guarantee on all products
          </p>
        </div>

        <div className="text-center p-8 bg-white rounded-xl shadow-lg card-hover border border-gray-100">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-900">
            📞 24/7 Support
          </h3>
          <p className="text-gray-600 text-lg leading-relaxed">
            Round-the-clock customer support
          </p>
        </div>
      </section>
    </div>
  );
}
