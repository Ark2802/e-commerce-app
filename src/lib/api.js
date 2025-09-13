const API_BASE_URL = "http://localhost:3001";

export async function getProducts() {
  try {
    const res = await fetch(`${API_BASE_URL}/products`, {
      next: { revalidate: 3600 }, // Revalidate every hour
    });
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getFeaturedProducts() {
  try {
    const products = await getProducts();
    // Return first 4 products as featured
    return products.slice(0, 4);
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
}

export async function getCart() {
  try {
    const res = await fetch(`${API_BASE_URL}/cart`, {
      cache: "no-store", // Always fetch fresh cart data
    });
    if (!res.ok) {
      throw new Error("Failed to fetch cart");
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching cart:", error);
    return [];
  }
}

export async function addToCart(product) {
  try {
    // Check if product already exists in cart
    const cart = await getCart();
    const existingItem = cart.find((item) => item.productId === product.id);

    if (existingItem) {
      // Update quantity
      const res = await fetch(`${API_BASE_URL}/cart/${existingItem.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quantity: existingItem.quantity + 1,
        }),
      });
      return res.json();
    } else {
      // Add new item
      const res = await fetch(`${API_BASE_URL}/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        }),
      });
      return res.json();
    }
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
}

export async function removeFromCart(cartItemId) {
  try {
    const res = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
      method: "DELETE",
    });
    return res.ok;
  } catch (error) {
    console.error("Error removing from cart:", error);
    throw error;
  }
}

export async function updateCartItemQuantity(cartItemId, quantity) {
  try {
    if (quantity <= 0) {
      return removeFromCart(cartItemId);
    }

    const res = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quantity }),
    });
    return res.json();
  } catch (error) {
    console.error("Error updating cart item:", error);
    throw error;
  }
}
