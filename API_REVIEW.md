# API / Navbar Review

- Preserved the existing navbar visual structure and button styling.
- `Kirish` and `Ro'yhatdan o'tish` use React Router links while retaining the existing UI.
- Auth endpoints follow the new API contract under `/api/auth/` and use trailing slashes.
- Registration no longer uses the removed SMS-validation flow. It calls `POST /api/auth/register/`, sends `phone_number`, `password`, optional `email`, `role: "user"`, and optional `metadata.name`, then stores the returned JWT tokens.
- Login calls `POST /api/auth/token/` with `phone_number` and `password`.
- Access tokens are refreshed through `POST /api/auth/token/refresh/` after a `401` when a refresh token is available.
- Profile loading and updates use `/api/auth/view-profile/` and `/api/auth/update-profile/`.
- Password changes are mapped to the documented `/api/auth/change-password/` endpoint.
- Admin user CRUD remains mapped to `/api/auth/users/` and is intended for staff/admin JWTs.
- Drugs, tags, pharmacies, stocks, and carts remain mapped to the documented `/api/` endpoints.
- Cart `items` remain read-only because the new backend README does not expose a cart-item REST endpoint.
- Delivery/courier endpoints are intentionally not added because the backend README says those URLs are not registered yet.
- Promotions continue using the documented public Tags, Drugs, Stocks, and Pharmacies endpoints rather than inventing a promotions endpoint.
- `.env` now points to the README's local API base URL: `http://127.0.0.1:8000/`.
