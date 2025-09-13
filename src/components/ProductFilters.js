"use client";

import { useState } from "react";
import {
  FunnelIcon,
  ChevronDownIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

export default function ProductFilters() {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const categories = [
    "All Categories",
    "Clothing",
    "Footwear",
    "Electronics",
    "Accessories",
  ];

  const sortOptions = [
    "Name (A-Z)",
    "Name (Z-A)",
    "Price (Low to High)",
    "Price (High to Low)",
    "Rating (High to Low)",
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
      {/* Filter Header */}
      <div className="p-4 border-b border-gray-200">
        <button
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          className="flex items-center justify-between w-full"
        >
          <div className="flex items-center space-x-2">
            <FunnelIcon className="h-5 w-5 text-gray-600" />
            <span className="text-lg font-semibold text-gray-800">
              Filters & Sort
            </span>
          </div>
          <ChevronDownIcon
            className={`h-5 w-5 text-gray-600 transition-transform duration-200 ${
              isFiltersOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Filter Content */}
      {isFiltersOpen && (
        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Categories */}
            <div>
              <h3 className="text-sm font-bold text-gray-800 mb-3">
                Categories
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {categories.map((category) => (
                  <label
                    key={category}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="category"
                      value={category}
                      className="mr-2 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-sm font-bold text-gray-800 mb-3">
                Price Range
              </h3>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="10000"
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-gray-600">
                  <span className="bg-gray-100 px-2 py-1 rounded">₹0</span>
                  <span className="bg-gray-100 px-2 py-1 rounded">₹10,000</span>
                </div>
              </div>
            </div>

            {/* Sort Options */}
            <div>
              <h3 className="text-sm font-bold text-gray-800 mb-3">Sort By</h3>
              <select className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white">
                {sortOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating Filter */}
            <div>
              <h3 className="text-sm font-bold text-gray-800 mb-3">Rating</h3>
              <div className="space-y-2">
                {[4, 3, 2, 1].map((rating) => (
                  <label
                    key={rating}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="mr-2 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="flex items-center">
                      <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                      <span className="text-sm text-gray-700">
                        {rating}+ Stars
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
            <button className="text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200">
              Clear All Filters
            </button>
            <div className="flex space-x-3">
              <button className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                Reset
              </button>
              <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
