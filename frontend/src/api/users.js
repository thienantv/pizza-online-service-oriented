import { apiFetch } from '../services/apiClient';

export function listUsers() {
	return apiFetch('/users');
}

export function getUser(id) {
	return apiFetch(`/users/${id}`);
}

export function updateUser(id, payload) {
	return apiFetch(`/users/${id}`, { method: 'PUT', body: payload });
}

export function deleteUser(id) {
	return apiFetch(`/users/${id}`, { method: 'DELETE' });
}

// backward-compatible aliases
export { listUsers as getAll, getUser as getById, updateUser as update, deleteUser as delete_ };
