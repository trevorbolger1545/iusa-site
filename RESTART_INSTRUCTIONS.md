# Fix Database Connection Error

The database connection error (Error code 14) requires restarting the dev server.

## Steps to Fix:

1. **Stop the current dev server:**
   - Press `Ctrl+C` in the terminal where `npm run dev` is running

2. **Restart the dev server:**
   ```bash
   npm run dev
   ```

3. **Try creating the admin user again:**
   - Go to http://localhost:3000/setup
   - Fill in the form and click "Create Admin User"

The `.env.local` file has been created with the correct database path. The dev server needs to be restarted to pick up this environment variable.

## If it still doesn't work:

Check the terminal output when you start the dev server. You should see:
```
Database URL: file:/Users/trevorbolger/iusa-site/dev.db
Database file exists: true
```

If you see `Database file exists: false`, the path might be wrong. Let me know and I'll fix it.

