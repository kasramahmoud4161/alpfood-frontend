import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // آدرس بک‌اند شما
});

// گرفتن غذاها از بک‌اند
export const getFoods = () => api.get('/foods/');

// گرفتن دسته‌بندی‌ها از بک‌اند (اگر اندپوینت اختصاصی داری، در غیر این صورت از روی غذاها فیلتر می‌شود)
export const getCategories = () => api.get('/categories/').catch(() => ({ data: [] }));

export default api;