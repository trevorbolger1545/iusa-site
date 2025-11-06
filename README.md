# IUSA Website - Irish University Sailing Association

A modern website for the Irish University Sailing Association built with Next.js, featuring event management, results, news, photos, documents, and a comprehensive admin panel.

## Features

- **Public Pages:**
  - Homepage with featured events, news, and photos
  - Events listing and detail pages
  - Event results
  - News articles
  - Photo gallery
  - Document downloads

- **Admin Panel:**
  - Secure authentication system
  - Dashboard with content statistics
  - Full CRUD operations for:
    - Events
    - Results
    - News articles
    - Photos
    - Documents
  - Draft/publish workflow
  - Image and file URL management

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** SQLite (development) / PostgreSQL (production)
- **ORM:** Prisma
- **Authentication:** NextAuth.js
- **Styling:** Tailwind CSS
- **Validation:** Zod + React Hook Form
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A database (SQLite for development, PostgreSQL for production on Vercel)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd iusa-site
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

For production on Vercel, use:
```env
DATABASE_URL="your-postgres-connection-string"
NEXTAUTH_SECRET="your-production-secret"
NEXTAUTH_URL="https://your-domain.vercel.app"
```

4. Generate Prisma Client and create database:
```bash
npx prisma generate
npx prisma db push
```

5. Create an admin user:
```bash
npm run create-admin
```

Or with custom credentials:
```bash
npm run create-admin admin@iusa.ie yourpassword "Admin Name"
```

6. Start the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Admin Access

- Admin login: `/admin/login`
- Admin dashboard: `/admin`
- Default credentials (if using create-admin script): `admin@iusa.ie` / `changeme123`

**⚠️ Important:** Change the default password after first login!

## File Uploads

The current implementation uses URL-based file uploads. You can:

1. **Use Vercel Blob Storage** (recommended for Vercel deployments):
   - Install `@vercel/blob`
   - Create an API route for file uploads
   - Update the admin forms to use the upload endpoint

2. **Use external services:**
   - Cloudinary (images)
   - AWS S3
   - Google Drive
   - Any service that provides direct file URLs

3. **Local storage** (development only):
   - Store files in `public/uploads`
   - Not recommended for production

## Database Management

### Development (SQLite)
The database file `dev.db` is created automatically and should be in `.gitignore`.

### Production (PostgreSQL on Vercel)
1. Add Vercel Postgres to your project
2. Update `DATABASE_URL` in Vercel environment variables
3. Run migrations: `npx prisma migrate deploy`

### Prisma Commands
```bash
# Generate Prisma Client
npx prisma generate

# Push schema changes to database
npx prisma db push

# Open Prisma Studio (database GUI)
npx prisma studio

# Create migration
npx prisma migrate dev --name migration-name
```

## Project Structure

```
iusa-site/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── admin/             # Admin pages
│   │   ├── api/               # API routes
│   │   ├── events/            # Public event pages
│   │   ├── news/              # Public news pages
│   │   ├── photos/            # Public photo pages
│   │   ├── documents/         # Public document pages
│   │   ├── results/           # Public results pages
│   │   └── page.tsx           # Homepage
│   ├── components/            # React components
│   └── lib/                   # Utilities (Prisma, Auth)
├── scripts/
│   └── create-admin.ts        # Admin user creation script
└── public/                     # Static assets
```

## Deployment on Vercel

1. Push your code to GitHub/GitLab/Bitbucket
2. Import the project in Vercel
3. Add environment variables:
   - `DATABASE_URL` (Vercel Postgres connection string)
   - `NEXTAUTH_SECRET` (generate a secure random string)
   - `NEXTAUTH_URL` (your Vercel domain)
4. Deploy!

The site will automatically build and deploy on every push to your main branch.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | Database connection string | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth.js sessions | Yes |
| `NEXTAUTH_URL` | Base URL of your application | Yes |

## Security Notes

- Always use strong passwords for admin accounts
- Change `NEXTAUTH_SECRET` to a secure random string in production
- Use HTTPS in production
- Consider implementing rate limiting for API routes
- Regularly update dependencies

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

[Add your license here]

## Support

For issues or questions, please contact [your contact information].
