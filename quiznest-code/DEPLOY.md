# Deploying QuizNest to a real URL

## 1. Database (free)
Create a Postgres database at neon.tech (or supabase.com). Copy the connection string.

## 2. Create the tables (once, from your computer)
Put the connection string in `.env` as DATABASE_URL, then run:
    npx prisma db push

## 3. package.json
Add this to "scripts" so Vercel generates the Prisma client on every build:
    "postinstall": "prisma generate"

## 4. Push to GitHub and deploy on Vercel
- Push the project to a GitHub repo.
- On vercel.com: Add New > Project > import the repo.
- Before deploying, add these Environment Variables:
    DATABASE_URL           your Neon/Supabase connection string
    NEXTAUTH_SECRET        run:  openssl rand -base64 32
    VIEW_SALT              run:  openssl rand -base64 32   (a different value)
    NEXTAUTH_URL           https://your-site.vercel.app   (change to your domain later)
    NEXT_PUBLIC_SITE_URL   same as NEXTAUTH_URL
    ADMIN_EMAIL            your email (admin alerts + shown on the Contact page)
    CONTACT_EMAIL          optional, public support email (falls back to ADMIN_EMAIL)
    RESEND_API_KEY         optional, for email alerts
    NEXT_PUBLIC_ADSENSE_ID   leave empty until AdSense approves you
    NEXT_PUBLIC_ADSENSE_SLOT leave empty until AdSense approves you
- Click Deploy.

## 5. Custom domain
Vercel > Settings > Domains. Add your domain, then update NEXTAUTH_URL and
NEXT_PUBLIC_SITE_URL to it and redeploy.

## 6. Make yourself admin
Sign up on the live site, then on your computer (with the live DATABASE_URL in .env):
    npx prisma studio
Open User, set your role to ADMIN. Now /admin works.

## 7. Add content
Fastest: /admin/import. Upload a CSV or JSON file (samples are linked on that page) to publish many quizzes at once.
Or add them one by one at /create. Approve other people's quizzes at /admin/quizzes. Fix typos any time with the Edit link.

## 8. Apply for AdSense
Apply with your domain. After approval, set NEXT_PUBLIC_ADSENSE_ID (ca-pub-...) and
NEXT_PUBLIC_ADSENSE_SLOT in Vercel and redeploy. /ads.txt is generated automatically.
