# Scripts

This folder contains utility scripts for testing and maintenance.

## test-auth.ts

A utility script to test database authentication and create test users.

### Usage

```bash
npx tsx scripts/test-auth.ts
```

### What it does:
- ✅ Tests database connection
- ✅ Counts total users
- ✅ Lists sample users (first 5)
- ✅ Creates a test user if none exist

### Test User Credentials (if created):
- **Email**: test@example.com
- **Password**: password123

### When to use:
- After setting up the database
- When you need to verify authentication is working
- To create a test user for development
- To check database connectivity
