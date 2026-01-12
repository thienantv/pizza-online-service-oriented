import { apiFetch } from '../services/apiClient';

export function listSizes() {
	return apiFetch('/pizza-sizes');
}

export function getSize(id) {
	return apiFetch(`/pizza-sizes/${id}`);
}

export function createSize(payload) {
	return apiFetch('/pizza-sizes', { method: 'POST', body: payload });
}

export function updateSize(id, payload) {
	return apiFetch(`/pizza-sizes/${id}`, { method: 'PUT', body: payload });
}

export function deleteSize(id) {
	return apiFetch(`/pizza-sizes/${id}`, { method: 'DELETE' });
}

// backward-compatible aliases
export { listSizes as getAll, getSize as getById, createSize as create, updateSize as update, deleteSize as delete_ };
