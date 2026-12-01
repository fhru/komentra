# Komentra

Komentra is an open source YouTube comment moderation app for catching Indonesian online gambling spam.

Gambling bots on YouTube rarely spell words normally. They swap letters for numbers, inject zero-width spaces, use Cyrillic homoglyphs, and wrap names in math Unicode fonts like `𝐊𝐨𝐢𝐒𝐋𝐎𝐓` or `𝗛 0 𝗞 I 𝟳 𝟳 𝟳` to slip past YouTube's built-in keyword filter. Komentra normalizes that obfuscation first, then scores each comment with a Linear SVM classifier.

The entire classifier runs in pure TypeScript inside a Next.js API route. You do not need a Python server, GPU, or Docker container to run or deploy it.

## How it works

1. The text normalizer in `src/lib/svm-classifier.ts` strips URLs, mentions, HTML, emojis, zero-width characters, and combining marks. It decomposes math Unicode fonts with NFKD, maps Cyrillic and Greek homoglyphs back to Latin letters, joins spaced-out words, reverses common gambling leetspeak, and expands Indonesian slang using `src/data/slang-dict.json`.
2. The classifier builds unigram and bigram TF-IDF features with L2 normalization from `src/data/svm-model.json`, a 151 KB export of 5,000 features trained with scikit-learn `SVC(kernel="linear", C=1.0)`.
3. `/api/predict` computes the dot product and sigmoid confidence score in Node.js in a few milliseconds per batch.

Viewer comment text stays in memory during inspection and is not written to the database.

## Stack

- Next.js 16 App Router, React 19, TypeScript
- Tailwind CSS v4, shadcn/ui, Phosphor Icons
- Better Auth with Google OAuth for YouTube channel access
- Drizzle ORM with Neon PostgreSQL for user accounts and aggregate stats
- Pure TypeScript Linear SVM inference at `/api/predict`

## Run locally

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The live demo scanner on the landing page works immediately without any API keys or database setup.

If Google OAuth and Neon credentials are not configured, `/login`, `/dashboard`, and `/inspect/[videoId]` fall back to built-in sample channel data so you can still test the full UI flow.

## Environment variables

Copy `.env.example` to `.env.local` and fill in your credentials when you want real Google login and database persistence:

```bash
cp .env.example .env.local
```

Required variables:

- `DATABASE_URL` points to your Neon PostgreSQL connection string.
- `BETTER_AUTH_SECRET` holds a random secret of at least 32 characters.
- `BETTER_AUTH_URL` is your app base URL, such as `http://localhost:3000` or your Vercel domain.
- `NEXT_PUBLIC_APP_URL` matches `BETTER_AUTH_URL`.
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` come from Google Cloud Console with the `https://www.googleapis.com/auth/youtube.force-ssl` scope enabled.

Push the Drizzle schema to Neon once your `DATABASE_URL` is set:

```bash
npx drizzle-kit push
```

## License

MIT
