# Quick Start Guide

## View Your Site

1. **Start the development server** (if not already running):
   ```bash
   npm run dev
   ```

2. **Open your browser** and go to:
   - **Public Site**: http://localhost:3000
   - **Admin Login**: http://localhost:3000/admin/login

## Create Your First Admin User

Since the admin creation script has module import issues, here are two ways to create an admin user:

### Option 1: Using Prisma Studio (Easiest)

1. Open a new terminal and run:
   ```bash
   export DATABASE_URL="file:./dev.db"
   npx prisma studio
   ```

2. Prisma Studio will open in your browser (usually http://localhost:5555)

3. Click on the "User" model

4. Click "Add record"

5. Fill in:
   - **id**: `admin-1` (or any unique ID)
   - **email**: `admin@iusa.ie`
   - **password**: You need to hash the password first. Run this in a terminal:
     ```bash
     node -e "const bcrypt=require('bcryptjs');bcrypt.hash('changeme123',10).then(h=>console.log(h))"
     ```
     Copy the hash and paste it in the password field
   - **name**: `Admin User`
   - **role**: `admin`
   - **createdAt**: Click the calendar icon and select today's date
   - **updatedAt**: Click the calendar icon and select today's date

6. Click "Save 1 change"

### Option 2: Using SQL directly

1. Generate a password hash:
   ```bash
   node -e "const bcrypt=require('bcryptjs');bcrypt.hash('changeme123',10).then(h=>console.log(h))"
   ```

2. Copy the hash output

3. Open your database (dev.db) with any SQLite tool or use:
   ```bash
   sqlite3 dev.db
   ```

4. Run:
   ```sql
   INSERT INTO User (id, email, password, name, role, "createdAt", "updatedAt") 
   VALUES ('admin-1', 'admin@iusa.ie', 'PASTE_YOUR_HASH_HERE', 'Admin User', 'admin', datetime('now'), datetime('now'));
   ```

## Login Credentials

After creating the admin user:
- **Email**: `admin@iusa.ie`
- **Password**: `changeme123`

⚠️ **Important**: Change this password after first login!

## What You Can Do Now

1. **View the public site** at http://localhost:3000
   - Currently empty, but the structure is ready

2. **Login to admin panel** at http://localhost:3000/admin/login
   - Dashboard shows content statistics
   - Navigate to different sections using the top menu

3. **Add content**:
   - Go to `/admin/events` and click "Add Event"
   - Go to `/admin/news` and click "Add News"
   - Go to `/admin/photos` and click "Add Photo"
   - Go to `/admin/documents` and click "Add Document"
   - Go to `/admin/results` and click "Add Result"

## File Uploads

Currently, the site uses URL-based uploads. For images and documents:
- Upload to a service like Cloudinary, Imgur, or Vercel Blob Storage
- Paste the URL in the admin forms

For production on Vercel, you can integrate Vercel Blob Storage for direct file uploads.

