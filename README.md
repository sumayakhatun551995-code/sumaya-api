# Sumaya API 💛

Sumaya Jannat-এর নিজের ছোট API — ক্যাপশন, হুক, হ্যাশট্যাগ আর পোস্ট আইডিয়ার জন্য।

## চালানো
```bash
node server.js
```
কোনো প্যাকেজ লাগবে না। পোর্ট বদলাতে `PORT=8080 node server.js`

## Endpoints
- `GET /` — API পরিচিতি
- `GET /health` — ঠিক আছে কিনা
- `GET /caption` — একটা ক্যাপশন
- `GET /hook` — একটা হুক লাইন
- `GET /hashtags` — হ্যাশট্যাগ লিস্ট
- `GET /idea` — একটা পোস্ট আইডিয়া

## API key (ঐচ্ছিক)
`SUMAYA_API_KEY` env সেট করলে প্রতিটা রিকোয়েস্টে `x-api-key` header লাগবে।
Key কখনো কোডে বা GitHub-এ রাখবে না — শুধু env-এ।
