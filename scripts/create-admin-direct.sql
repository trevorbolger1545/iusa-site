-- Run this SQL directly in your database or through Prisma Studio
-- First, you need to hash a password. Use: node -e "const bcrypt=require('bcryptjs');bcrypt.hash('changeme123',10).then(h=>console.log(h))"
-- Then replace the hash below

-- Example (password: changeme123):
-- INSERT OR REPLACE INTO User (id, email, password, name, role, "createdAt", "updatedAt") 
-- VALUES ('admin-1', 'admin@iusa.ie', '$2a$10$YourHashedPasswordHere', 'Admin User', 'admin', datetime('now'), datetime('now'));

