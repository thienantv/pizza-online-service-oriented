// Services for pizzas should only contain data processing helpers.
// HTTP calls belong to `src/api/pizzas.js`.

export function normalizePizza(p = {}) {
  return {
    id: p.id,
    name: p.name || p.ten || '',
    price: Number(p.price || p.gia_co_ban || 0),
    description: p.description || p.mo_ta || '',
    categoryId: p.category_id || p.danh_muc_id,
    currency: p.currency || 'VND',
    ...p
  };
}

export function preparePizzaPayload(values = {}) {
  // adapt frontend form fields to backend API shape if needed
  return {
    name: values.name || values.ten,
    price: values.price || values.gia_co_ban,
    description: values.description || values.mo_ta,
    category_id: values.category_id || values.danh_muc_id,
    ...values
  };
}
