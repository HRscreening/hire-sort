This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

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

## Public careers API contract

The careers directory reads `NEXT_PUBLIC_API_URL` (or the server-side `APP_BACKEND_URL` when that is unset). The configured public API provides `GET /api/v2/careers/jobs?page=1&page_size=20`; the frontend also requests `page_size=100` to build job sitemaps. Return only published, open, client-authorized jobs, sorted by `posted_at` descending with `id` as a stable tie-breaker. The response is `{ "items": [...], "page": 1, "page_size": 20, "total": 123 }`. Each item needs `id`, `title`, `company_name`, `location`, `work_arrangement`, `employment_type`, `job_summary`, and `posted_at`. `updated_at` is optional; sitemaps use `posted_at` when it is absent. Nullable display fields can be `null`. Dates must be ISO 8601.

The existing `GET /api/v2/screenings/{jobId}/get-job-details-public` endpoint must also return `status: "open" | "closed"`. Closed or expired jobs must be reported as `closed` immediately. For accurate Google job markup, open jobs should return `posted_at`, a complete `details` description, `company_name`, `location_country_code` (ISO 3166-1 alpha-2), and `is_remote`. Optional fields are `valid_through`, `updated_at`, `employer_logo_url`, and `employer_website_url`. Missing required markup fields leave the page accessible but omit `JobPosting` structured data.
