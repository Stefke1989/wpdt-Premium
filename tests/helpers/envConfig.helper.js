export const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
export const ADMIN_URL = `${BASE_URL}/wp-admin/`;
export const LOGIN_URL = `${BASE_URL}/wp-login.php`;
export const BASE_URL_REGEX = new RegExp(BASE_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
