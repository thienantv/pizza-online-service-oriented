import { apiFetch, API_BASE, getAuthHeader } from '../services/apiClient';

export function listPizzas(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return apiFetch('/pizzas' + (qs ? `?${qs}` : ''));
}

export function getPizza(id) {
	return apiFetch(`/pizzas/${id}`);
}

export function createPizza(payload) {
	return apiFetch('/pizzas', { method: 'POST', body: payload });
}

export function updatePizza(id, payload) {
	return apiFetch(`/pizzas/${id}`, { method: 'PUT', body: payload });
}

export function deletePizza(id) {
	return apiFetch(`/pizzas/${id}`, { method: 'DELETE' });
}

export async function uploadPizzaImages(pizzaId, files = []) {
	const form = new FormData();
	files.forEach(f => form.append('images', f));
	const headers = getAuthHeader();
	const res = await fetch(API_BASE + `/pizzas/${pizzaId}/images`, {
		method: 'POST',
		headers,
		body: form
	});
	if (!res.ok) throw new Error(await res.text().catch(() => res.statusText));
	return res.json();
}

// backward-compatible aliases
export { listPizzas as getPizzas, listPizzas as getAll, getPizza as getById, createPizza as create, updatePizza as update, deletePizza as delete_ };
