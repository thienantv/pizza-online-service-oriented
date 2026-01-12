import { apiFetch } from '../services/apiClient';

export function createOrUpdateReview(payload) {
  return apiFetch('/reviews', { method: 'POST', body: payload });
}

export function getReviewsByPizza(pizzaId) {
  return apiFetch(`/pizzas/${pizzaId}/reviews`);
}

export function deleteReview(pizzaId, userId) {
  return apiFetch(`/pizzas/${pizzaId}/reviews/${userId}`, { method: 'DELETE' });
}

export function getPendingReviews() {
  return apiFetch('/reviews/pending');
}

export { createOrUpdateReview as create, getReviewsByPizza as getByPizza, deleteReview as delete_ };
