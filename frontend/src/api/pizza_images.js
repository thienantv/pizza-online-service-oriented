import { apiFetch, API_BASE, getAuthHeader } from '../services/apiClient';

export function getImages(pizzaId) {
	return apiFetch(`/pizzas/${pizzaId}/images`);
}

export async function uploadImage(pizzaId, file) {
	const formData = new FormData();
	formData.append('image', file);
	const headers = getAuthHeader();
	const res = await fetch(API_BASE + `/pizzas/${pizzaId}/images`, {
		method: 'POST',
		headers,
		body: formData
	});
	if (!res.ok) throw new Error(await res.text().catch(() => res.statusText));
	return res.json();
}

export function setAsMain(pizzaId, imageId) {
	return apiFetch(`/pizzas/${pizzaId}/images/${imageId}/main`, { method: 'POST', body: {} });
}

export function deleteImage(pizzaId, imageId) {
	return apiFetch(`/pizzas/${pizzaId}/images/${imageId}`, { method: 'DELETE' });
}
