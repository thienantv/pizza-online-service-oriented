import { apiFetch } from '../services/apiClient';

export function listBanners() {
	return apiFetch('/banners');
}

export function getActiveBanners() {
	return apiFetch('/banners?active=1');
}

export function getBanner(id) {
	return apiFetch(`/banners/${id}`);
}

export function createBanner(payload) {
	return apiFetch('/banners', { method: 'POST', body: payload });
}

export function updateBanner(id, payload) {
	return apiFetch(`/banners/${id}`, { method: 'PUT', body: payload });
}

export function deleteBanner(id) {
	return apiFetch(`/banners/${id}`, { method: 'DELETE' });
}

// backward-compatible aliases
export { listBanners as getAll, getBanner as getById, createBanner as create, updateBanner as update, deleteBanner as delete_ };
