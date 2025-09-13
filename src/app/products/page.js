import { getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";

// This page uses Server-Side Rendering for fresh data on each request
export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-4">
          All Products
        </h1>
        <p className="text-gray-600">
          Browse our complete collection of products ({products.length} items)
        </p>
      </div>

      {/* Filter Section at Top */}
      <ProductFilters />

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <svg
              className="mx-auto h-20 w-20 md:h-24 md:w-24 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-3m-13 0h3m-3 0l3-3m0 0l3 3M9 8l3 3l3-3"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              No products found
            </h3>
            <p className="mt-2 text-gray-500 text-center">
              Please start the JSON server to load products.
            </p>
            <div className="mt-4 p-4 bg-blue-50 rounded-md">
              <p className="text-sm text-blue-700 text-center">
                Run:{" "}
                <code className="bg-blue-100 px-2 py-1 rounded text-xs">
                  npm run json-server
                </code>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Load More Button (for pagination) */}
      {products.length > 8 && (
        <div className="text-center mt-8 md:mt-12">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors">
            Load More Products
          </button>
        </div>
      )}
    </div>
  );
}
