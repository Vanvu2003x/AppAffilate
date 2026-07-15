# Affiliate Backend

Backend API built with Node.js and Express.

## Stack

- Node.js
- Express
- Prisma
- SQLite
- dotenv
- cors
- helmet
- morgan
- bcryptjs
- jsonwebtoken

## Setup

```bash
npm install
copy .env.example .env
npm run db:generate
npm run db:migrate
npm run dev
```

The API will run at:

```text
http://localhost:4000
```

Health check:

```text
GET http://localhost:4000/api/health
```

Swagger UI:

```text
http://localhost:4000/api/docs
```

## Folder Structure

```text
src/
  app.js
  server.js
  config/
  middlewares/
  modules/
    auth/
    users/
    affiliate/
    clicks/
    commissions/
  routes/
  utils/
```

## API Routes

```text
GET  /api/health
POST /api/auth/register
POST /api/auth/login
POST /api/auth/google
GET  /api/auth/me
GET  /api/users
GET  /api/users/me
PATCH /api/users/me
PATCH /api/users/me/password
GET  /api/users/:id
POST /api/affiliate/links
GET  /api/clicks
POST /api/clicks
GET  /api/commissions
POST /api/shopee/short-link
GET  /api/shopee/product-offers
GET  /api/wallet
GET  /api/wallet/banks
GET  /api/wallet/bank-accounts
POST /api/wallet/bank-accounts
PATCH /api/wallet/bank-accounts/:id
DELETE /api/wallet/bank-accounts/:id
```

## Architecture

```text
route -> controller -> service -> database
```

## Auth Payloads

Register:

```json
{
  "email": "publisher@example.com",
  "password": "secret123",
  "name": "Publisher"
}
```

Login:

```json
{
  "email": "publisher@example.com",
  "password": "secret123"
}
```

Google login:

```json
{
  "idToken": "google-id-token-from-frontend",
  "username": "publisher_vu"
}
```

Protected routes require:

```text
Authorization: Bearer <token>
```

Update profile:

```json
{
  "fullName": "Nguyen Van Vu",
  "displayName": "Vu Affiliate",
  "phone": "0822423381",
  "dob": "2003-01-01",
  "gender": "PRIVATE",
  "bio": null,
  "address": "Ha Noi"
}
```

Use `multipart/form-data` with field `avatar` to upload an avatar image. Gmail follows the authenticated user email and cannot be changed in profile.

Change password:

```json
{
  "currentPassword": "secret123",
  "newPassword": "newsecret123"
}
```

## Database

The project uses Prisma with SQLite for local development.

To switch to MySQL later, update the Prisma datasource provider and `DATABASE_URL`.

## Wallet

Wallet fields:

```text
id
userId
currentBalance
totalReceived
totalWithdrawn
```

Create bank account:

```json
{
  "bankCode": "VCB",
  "accountNumber": "123456789",
  "accountName": "NGUYEN VAN VU",
  "isDefault": true
}
```

Supported banks are loaded from VietQR: `GET https://api.vietqr.io/v2/banks`.

## Shopee Affiliate

Set these values in `.env` before calling Shopee:

```text
SHOPEE_AFFILIATE_ENDPOINT="https://open-api.affiliate.shopee.vn/graphql"
SHOPEE_AFFILIATE_APP_ID="your-app-id"
SHOPEE_AFFILIATE_SECRET="your-secret"
PUBLIC_COMMISSION_SHARE_PERCENT=50
```

Generate short affiliate link:

```json
{
  "originUrl": "https://shopee.vn/product-link"
}
```

Response:

```json
{
  "data": {
    "provider": "SHOPEE",
    "originUrl": "https://shopee.vn/product-link",
    "affiliateUrl": "https://s.shopee.vn/xxxx",
    "subIds": ["user_<id>"],
    "commission": {
      "sharePercent": 50,
      "displayed": {
        "rate": null,
        "amount": null
      }
    }
  }
}
```

`commission.displayed` is the value shown to users after applying `PUBLIC_COMMISSION_SHARE_PERCENT`.

Product offers query:

```text
GET /api/shopee/product-offers?keyword=phone&page=1&limit=10&sortType=5
```
