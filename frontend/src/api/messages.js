import { apiFetch } from '../services/apiClient';

export function sendMessage(payload) {
  return apiFetch('/messages/chat', { method: 'POST', body: payload });
}

export function getChatUsers() {
  return apiFetch('/messages/chat/users');
}

export function getChatHistory(userId) {
  return apiFetch(`/messages/chat/user/${userId}`);
}

export { sendMessage as send, getChatUsers, getChatHistory };
