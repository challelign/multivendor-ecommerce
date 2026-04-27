This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# to generate the importMap

npx payload generate:importmap

## Getting Started

(Important: You still need to ensure that when you create an Attribute, you actually assign it to the correct Subcategory within the Categories collection settings in the admin panel so that they show up.)

You can now add more translations to
messages/en.json
and
messages/am.json
as you add new features. The useTranslations hook is available in all client components, and getTranslations can be used in server components.

// "signUpDesciption": "በ hulubedej ላይ ገንዘብ እያገኙ ከሚገኙ 1,500 በላይ ፈጣሪዎችና የምርት ሻጮች ጋር ይቀላቀሉ።",
"signUpDesciption": "Join over 1,500 creators and product sellers earning money on hulubedej.",

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

# pnpm run db:seed

Install:
pnpm add -D ts-node typescript
"db:seed": "ts-node src/seed.ts"

or

# pnpm run db:seed

"db:seed": "bun run src/seed.ts"

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

pnpm run generate:types

# Step to create ably account and token

1. Install the Ably Chat SDK, this will also install the Ably Pub/Sub SDK as a dependency:
   pnpm install @ably/chat ably

Install the Ably CLI:
pnpm install -g @ably/cli

2. Run the following to log in to your Ably account and set the default app and API key:
   ably login

token

eyJ0eXAiOiJKV1QiLCJ2ZXJzaW9uIjoxLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiI1Y2U2YzQ0Yi04Y2Y5LTQ4ODAtYjcyZC1jMGYwMDkxMmNmNGYiLCJpc3MiOiJhYmx5LmNvbSIsImlhdCI6MTc3NTM5Mzg2OSwic3ViIjo5NjU2N30.lNPco_kpwm21m0F6W8VygnVF_SmK0Gn_b-dMXzVjcto

# SEO & OpenGraph Dynamic Cards: Generate dynamic social share images for every product using @vercel/og to improve organic social traffic.

# Image Optimization Hierarchy: Beyond sharp, implementing a CDN (Cloudinary/AWS CloudFront) for global asset delivery is critical for performance.

⚠️ Risks & Technical Debt

Task 1.Aggregation Bottleneck: The live getFilterCounts aggregation is a "Deceptively Simple" performance killer. Even without Redis, we should explore pre-calculating counts into a separate CategoryStatistics collection for O(1) reads.

Task 2. Single Point of Failure (Ably): Ensure the chat system has a fallback or robust retry logic if the external real-time provider is unreachable. Adopt a "Micro-Service Ready" Core: Continue keeping business logic in the src/services layer. This makes it easier to extract a service (like Search or Chat) into a separate microservice if needed.

Task 3. Large-Object Typescript Debt: The payload-types.ts is growing rapidly. Splitting types by module will prevent IDE slowdowns as the schema expands.

Task 4. Database Indexing: Several complex queries in product.service.ts lack compound indexes, which could lead to collection scans during high traffic.

🧠 Strategic Recommendations

Task 5.Adopt a "Micro-Service Ready" Core: Continue keeping business logic in the src/services layer. This makes it easier to extract a service (like Search or Chat) into a separate microservice if needed.

Task 6.Implement Rate Limiting: At the tRPC and API level, implement rate limiting (using upstash or similar) to protect against DDoS and scraping of your unique product data.

Task 7.Proactive Expiry Notifications: An automated notification service (Email/SMS) that alerts tenants 48 hours before a paid listing expires.

Task 8.Escrow-lite / Reputation System: Since the platform doesn't handle shipping, a "Post-Interaction Review" system is vital. Buyers should be able to rate a seller's responsiveness and honesty after a chat conversation.

Task 9.Subscription-Based Boosting: In the ProductService.buildSearchQuery we worked on, "Paid" listings should receive a weighted score boost so they always appear above "Free" listings in search results.

Task 10.Tenant-Specific Analytics: Show tenants exactly how many users viewed their products and how many clicked "Chat," providing tangible proof of the value of their paid subscription.

Task 11.ID Verification Workflow with AI: Integration with a service like Jumio or Sumsub for automated National ID processing using OCR and face-matching, reducing admin overhead.


✔Task 12.Multi-Tier Trust Badging: Implement a visual hierarchy based on verification levels:
Bronze: Email Verified
Silver: Phone Verified
Gold: National ID Verified (Requires admin manual approval workflow)
