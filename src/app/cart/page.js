"use client";

import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { setCartItems } from "@/store/cartSlice";
import CartItem from "@/components/CartItem";
import Link from "next/link";

export default function CartPage() {
  const dispatch = useDispatch();
  const {
    items: cartItems,
    totalItems,
    totalAmount,
  } = useSelector((state) => state.cart);

  // Load cart items from backend on component mount
  useEffect(() => {
    const loadCartItems = async () => {
      try {
        const response = await fetch("http://localhost:3001/cart");
        if (response.ok) {
          const items = await response.json();
          dispatch(setCartItems(items));
        }
      } catch (error) {
        console.error("Failed to load cart items:", error);
      }
    };

    loadCartItems();
  }, [dispatch]);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <svg
              className="mx-auto h-24 w-24 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H17M9 19v.01M20 19v.01"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              Your cart is empty
            </h3>
            <p className="mt-2 text-gray-500">
              Start adding some items to your cart to see them here.
            </p>
            <div className="mt-6">
              <Link
                href="/products"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const shippingCost = totalAmount > 999 ? 0 : 50;
  const taxAmount = Math.round(totalAmount * 0.18);
  const finalTotal = totalAmount + shippingCost + taxAmount;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <p className="text-gray-600">
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Items in your cart</h2>
            <div className="space-y-0">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <Link
              href="/products"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">
                  ₹{totalAmount.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {shippingCost === 0 ? "Free" : `₹${shippingCost}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">
                  ₹{taxAmount.toLocaleString()}
                </span>
              </div>

              <hr className="my-4" />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>₹{finalTotal.toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full mt-6 bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium">
              Proceed to Checkout
            </button>

            <p className="text-xs text-gray-500 mt-4 text-center">
              Secure checkout powered by SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
