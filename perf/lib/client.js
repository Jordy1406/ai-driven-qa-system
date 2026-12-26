import http from 'k6/http';

export const BASE_URL = __ENV.BASE_URL || 'https://restful-booker.herokuapp.com';

const jsonHeaders = { 'Content-Type': 'application/json', Accept: 'application/json' };

export function post(path, body, extraHeaders = {}) {
  return http.post(`${BASE_URL}${path}`, JSON.stringify(body), {
    headers: { ...jsonHeaders, ...extraHeaders },
    tags: { name: `POST ${path}` },
  });
}

// opts.expectedStatuses: status selain 2xx yang memang diharapkan (mis. 404 setelah delete)
export function get(path, extraHeaders = {}, opts = {}) {
  // tag name supaya /booking/123 dan /booking/456 terhitung satu metrik
  const name = path.replace(/\/\d+/g, '/:id');
  return http.get(`${BASE_URL}${path}`, {
    headers: { ...jsonHeaders, ...extraHeaders },
    tags: { name: `GET ${name}` },
    ...(opts.expectedStatuses && { responseCallback: http.expectedStatuses(...opts.expectedStatuses) }),
  });
}

// Request tulis Restful Booker butuh token di header Cookie (lihat dokumentasi API).
function withToken(token) {
  return { ...jsonHeaders, Cookie: `token=${token}` };
}

function nameOf(method, path) {
  return `${method} ${path.replace(/\/\d+/g, '/:id')}`;
}

export function put(path, body, token) {
  return http.put(`${BASE_URL}${path}`, JSON.stringify(body), {
    headers: withToken(token),
    tags: { name: nameOf('PUT', path) },
  });
}

export function patch(path, body, token) {
  return http.patch(`${BASE_URL}${path}`, JSON.stringify(body), {
    headers: withToken(token),
    tags: { name: nameOf('PATCH', path) },
  });
}

export function del(path, token) {
  return http.del(`${BASE_URL}${path}`, null, {
    headers: withToken(token),
    tags: { name: nameOf('DELETE', path) },
  });
}
