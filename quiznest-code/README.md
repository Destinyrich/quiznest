# QuizNest: complete code (backend + frontend + admin, already merged)

1. npx create-next-app@14 quiznest --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"
2. Copy EVERYTHING inside this quiznest-code folder into quiznest. Choose "Replace" when asked.
3. npm i @prisma/client@6 next-auth bcryptjs && npm i -D prisma@6 @types/bcryptjs
4. Create .env (see below)
5. npx prisma generate
6. npx prisma migrate dev --name init
7. npm run dev  ->  http://localhost:3000
8. Sign up at /signup, then: npx prisma studio -> User -> set your role to ADMIN -> open /admin

.env
DATABASE_URL="postgresql://user:password@host:5432/quiznest"
NEXTAUTH_SECRET="long-random-string"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
VIEW_SALT="another-long-random-string"
NEXT_PUBLIC_ADSENSE_ID=""
NEXT_PUBLIC_ADSENSE_SLOT=""
ADMIN_EMAIL="you@example.com"
RESEND_API_KEY=""
MAIL_FROM="QuizNest <onboarding@resend.dev>"

Quiz.questions JSON: [{ "q": "...", "options": ["a","b","c","d"], "answerIndex": 1 }]
Add a few Quiz rows with status PUBLISHED in Prisma Studio to see the site populated.
