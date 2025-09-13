"use client";

import { TrashIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "@/store/cartSlice";
import { useState } from "react";

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const handleRemove = async () => {
    setIsLoading(true);
    try {
      // Remove from Redux store
      dispatch(removeFromCart(item.id));

      // Also sync with backend
      await fetch(`http://localhost:3001/cart/${item.id}`, {
        method: "DELETE",
      });
    } catch (error) {
      console.error("Failed to remove item:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateQuantity = async (newQuantity) => {
    setIsLoading(true);
    try {
      // Update Redux store
      dispatch(updateQuantity({ id: item.id, quantity: newQuantity }));

      // Also sync with backend
      await fetch(`http://localhost:3001/cart/${item.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quantity: newQuantity }),
      });
    } catch (error) {
      console.error("Failed to update quantity:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center py-6 border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200 rounded-lg px-4 group">
      <div className="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-200">
        {/* Placeholder for product image */}
        <svg
          className="h-10 w-10 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>

      <div className="ml-6 flex-1">
        <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-200">
          {item.name}
        </h3>
        <p className="text-blue-600 font-semibold text-lg">
          ₹{item.price.toLocaleString()}
        </p>
        <p className="text-sm text-gray-500 mt-1">Unit Price</p>
      </div>

      <div className="flex items-center space-x-4">
        {/* Quantity Controls */}
        <div className="flex items-center border-2 border-gray-200 rounded-xl bg-white shadow-sm">
          <button
            onClick={() => handleUpdateQuantity(item.quantity - 1)}
            disabled={item.quantity <= 1 || isLoading}
            className="p-2 hover:bg-red-50 hover:text-red-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-l-xl"
          >
            <MinusIcon className="h-4 w-4" />
          </button>
          <span className="px-4 py-2 text-gray-900 font-bold text-lg min-w-[50px] text-center bg-gray-50">
            {item.quantity}
          </span>
          <button
            onClick={() => handleUpdateQuantity(item.quantity + 1)}
            disabled={isLoading}
            className="p-2 hover:bg-green-50 hover:text-green-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-r-xl"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Total Price */}
        <div className="text-right min-w-[100px]">
          <div className="text-xl font-bold text-gray-900">
            ₹{(item.price * item.quantity).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">Total</div>
        </div>

        {/* Remove Button */}
        <button
          onClick={handleRemove}
          disabled={isLoading}
          className="p-3 text-red-500 hover:bg-red-100 hover:text-red-700 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
        >
          <TrashIcon className="h-5 w-5 group-hover/btn:scale-110 transition-transform duration-200" />
        </button>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
  );
}
