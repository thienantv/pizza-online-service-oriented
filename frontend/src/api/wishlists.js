import { apiFetch } from '../services/apiClient';

export function addToWishlist(userId, pizzaId) {
  return apiFetch('/wishlists', { 
    method: 'POST', 
    body: { user_id: userId, pizza_id: pizzaId } 
  });
}

export function getWishlist(userId) {
  return apiFetch(`/users/${userId}/wishlists`);
}

export function removeFromWishlist(userId, pizzaId) {
  return apiFetch(`/users/${userId}/wishlists/${pizzaId}`, { method: 'DELETE' });
}

export { addToWishlist as add, getWishlist as list, removeFromWishlist as remove };
