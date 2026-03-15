const CART_STORAGE_KEY = "productsInCart";

export function getCartItems() {
  const storedItems = localStorage.getItem(CART_STORAGE_KEY);

  if (!storedItems) {
    return [];
  }

  try {
    return JSON.parse(storedItems);
  } catch (error) {
    return [];
  }
}

export function saveCartItems(items) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

export function addCartItem(item) {
  const nextItems = [...getCartItems(), item];
  saveCartItems(nextItems);
  return nextItems;
}

export function removeCartItemByIndex(itemIndex) {
  const nextItems = getCartItems().filter((_, index) => index !== itemIndex);
  saveCartItems(nextItems);
  return nextItems;
}

export function clearCart() {
  saveCartItems([]);
}
