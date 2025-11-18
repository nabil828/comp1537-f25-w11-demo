When you use `credentials: "include"` in a fetch request, you're telling the browser to send cookies along with the request. Browsers have strict security rules about when cookies can be sent cross-origin:

**Cookie Domain Matching Rules:**

1. Cookies are set with a specific domain (in your case, the backend at `:5000` sets session cookies)
2. When a cookie is set by `127.0.0.1:5000`, the browser associates it with the domain `127.0.0.1`
3. When a cookie is set by `localhost:5000`, the browser associates it with the domain `localhost`

**Why strict matching matters:**

- Even though `localhost` and `127.0.0.1` point to the same machine, browsers treat them as **different domains** for security
- A cookie set by `127.0.0.1:5000` can only be sent back to `127.0.0.1:5000` (same domain)
- If you try to fetch from `localhost:5000`, the browser won't send cookies that were set by `127.0.0.1:5000` because the domains don't match

**In your scenario:**

1. Frontend runs at `http://127.0.0.1:5500` (Live Server)
2. You login → backend at `127.0.0.1:5000` sets a session cookie with domain `127.0.0.1`
3. If you then fetch to `localhost:5000`, the browser refuses to send that session cookie because `localhost ≠ 127.0.0.1`
4. Backend doesn't receive the session cookie → authentication fails

This is why you must use `127.0.0.1` consistently everywhere when working with `credentials: "include"`.
