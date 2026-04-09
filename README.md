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
