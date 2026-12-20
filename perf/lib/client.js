import http from 'k6/http';

export const BASE_URL = __ENV.BASE_URL || 'https://restful-booker.herokuapp.com';

const jsonHeaders = { 'Content-Type': 'application/json', Accept: 'application/json' };

export function post(path, body, extraHeaders = {}) {
  return http.post(`${BASE_URL}${path}`, JSON.stringify(body), {
    headers: { ...jsonHeaders, ...extraHeaders },
    tags: { name: `POST ${path}` },
  });
}

export function get(path, extraHeaders = {}) {
  // tag name supaya /booking/123 dan /booking/456 terhitung satu metrik
  const name = path.replace(/\/\d+/g, '/:id');
  return http.get(`${BASE_URL}${path}`, {
    headers: { ...jsonHeaders, ...extraHeaders },
    tags: { name: `GET ${name}` },
  });
}
