import { apiFetch } from '../services/apiClient';

export function createContact(payload) {
	return apiFetch('/contacts', { method: 'POST', body: payload });
}

export function listContacts() {
	return apiFetch('/contacts');
}

export function getContact(id) {
	return apiFetch(`/contacts/${id}`);
}

export function deleteContact(id) {
	return apiFetch(`/contacts/${id}`, { method: 'DELETE' });
}

// backward-compatible aliases
export { listContacts as getAll, getContact as getById, createContact as create, deleteContact as delete_ };
