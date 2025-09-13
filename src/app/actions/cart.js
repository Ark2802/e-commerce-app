"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import {
  addToCart as apiAddToCart,
  removeFromCart as apiRemoveFromCart,
  updateCartItemQuantity as apiUpdateCartItemQuantity,
} from "@/lib/api";

export async function addToCartAction(product) {
  try {
    const result = await apiAddToCart(product);

    // Revalidate relevant paths to update UI
    revalidatePath("/cart");
    revalidatePath("/");
    revalidatePath("/products");

    // Revalidate cart-related tags
    revalidateTag("cart");

    return { success: true, data: result };
  } catch (error) {
    console.error("Server action - Add to cart failed:", error);
    return { success: false, error: error.message };
  }
}

export async function removeFromCartAction(cartItemId) {
  try {
    const result = await apiRemoveFromCart(cartItemId);

    // Revalidate relevant paths
    revalidatePath("/cart");
    revalidatePath("/");
    revalidatePath("/products");

    // Revalidate cart-related tags
    revalidateTag("cart");

    return { success: true, data: result };
  } catch (error) {
    console.error("Server action - Remove from cart failed:", error);
    return { success: false, error: error.message };
  }
}

export async function updateCartQuantityAction(cartItemId, quantity) {
  try {
    const result = await apiUpdateCartItemQuantity(cartItemId, quantity);

    // Revalidate relevant paths
    revalidatePath("/cart");
    revalidatePath("/");
    revalidatePath("/products");

    // Revalidate cart-related tags
    revalidateTag("cart");

    return { success: true, data: result };
  } catch (error) {
    console.error("Server action - Update cart quantity failed:", error);
    return { success: false, error: error.message };
  }
}
