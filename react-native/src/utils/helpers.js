export const money = value =>
  value.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
export const matches = (name, query) =>
  name.toLowerCase().includes(query.trim().toLowerCase());
