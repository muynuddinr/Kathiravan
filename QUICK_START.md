# Admin Dashboard - Quick Start Guide

## 🚀 Getting Started

The admin dashboard is now fully set up and running! Here's how to use it:

## 📍 Access Points

### 1. Admin Login Page
**URL**: `http://localhost:3000/admin`

**Demo Credentials**:
```
Username: admin
Password: admin123
```

### 2. Dashboard (After Login)
**URL**: `http://localhost:3000/dashboard`

## 🎯 What You Can Do

### Login Page Features
- ✅ Clean, modern login interface
- ✅ JWT token-based authentication
- ✅ Secure password validation
- ✅ Error handling and feedback
- ✅ Responsive design

### Dashboard Features

#### Header
- 📅 Real-time date and time display (updates every second)
- 👤 Admin name display (Moin)
- 🟢 Server connection status
- 🟢 Database connection status
- 🚪 Logout button

#### Sidebar Navigation
- 📊 Dashboard home
- 📧 Contact Enquiry management
- 📰 Newsletter Enquiry management

#### Dashboard Home
- 📈 Statistics cards (Total Enquiries, Contact Messages, Newsletter Subscribers)
- ⚡ Quick action buttons for easy navigation
- ℹ️ Demo information section

### Contact Enquiry Page
**URL**: `/dashboard/contact-enquiry`

Features:
- 🔍 Search by name, email, or subject
- 📋 View all enquiries in a table
- 👁️ Click "View" to see full message details
- 🗑️ Delete enquiries
- 🏷️ Status tracking (New, Pending, Resolved)

### Newsletter Enquiry Page
**URL**: `/dashboard/newsletter-enquiry`

Features:
- 📊 Statistics (Total & Active subscribers)
- 🔍 Search by name or email
- 📋 View all subscribers
- 📊 Status indicators (Active, Unsubscribed)
- 🗑️ Remove subscribers
- 📥 Export CSV functionality (UI ready)

## 🔐 Security

- ✅ JWT authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes (middleware checks)
- ✅ Token expiration (24 hours)
- ✅ Secure token storage in localStorage

## 📁 Key Files Created

```
src/
├── app/
│   ├── admin/page.tsx                          # Login page
│   ├── api/auth/login/route.ts                # Login API
│   ├── api/auth/verify/route.ts               # Token verification
│   ├── dashboard/
│   │   ├── layout.tsx                         # Dashboard layout
│   │   ├── page.tsx                           # Home
│   │   ├── contact-enquiry/page.tsx           # Contact enquiries
│   │   └── newsletter-enquiry/page.tsx        # Newsletter enquiries
│   └── Components/
│       ├── DashboardHeader.tsx                # Header component
│       └── DashboardSidebar.tsx               # Sidebar component
├── middleware.ts                              # Auth middleware
└── package.json
```

## 🧪 Testing the System

### Test Login Flow
1. Go to `http://localhost:3000/admin`
2. Enter username: `admin`
3. Enter password: `admin123`
4. Click "Login"
5. You should be redirected to the dashboard

### Test Protected Routes
1. Try accessing `/dashboard` without logging in
2. You'll be redirected to `/admin` automatically
3. Login to access the dashboard

### Test Demo Data
1. Navigate to "Contact Enquiry"
2. Try searching for enquiries
3. Click "View" on any enquiry to see details
4. Try deleting an enquiry

5. Navigate to "Newsletter Enquiry"
6. View subscriber statistics
7. Search for subscribers
8. Remove a subscriber

## 🛠️ Customization

### Change Admin Name
Edit `/src/app/Components/DashboardHeader.tsx` and `/src/app/Components/DashboardSidebar.tsx`:
Replace `"Moin"` with your name

### Update Demo Data
Edit `/src/app/dashboard/contact-enquiry/page.tsx` and `/src/app/dashboard/newsletter-enquiry/page.tsx`
to add your own data

### Change Admin Credentials
Edit `/src/app/api/auth/login/route.ts`

### Customize Colors
Tailwind CSS classes are used throughout. Edit the `className` attributes to change colors.

## 📦 Dependencies Installed

- `jsonwebtoken` - JWT token generation and verification
- `bcryptjs` - Password hashing
- `@types/jsonwebtoken` - TypeScript types for JWT
- `next` - React framework
- `typescript` - Type safety
- `tailwindcss` - Styling
- `react-icons` - Icon library

## 🚀 Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

## ⚠️ Important Notes

1. **Change JWT_SECRET in production** - Currently using a default value
2. **Update database connection** - Demo uses mock data
3. **Configure email service** - For enquiry notifications
4. **Update admin credentials** - Change from default demo credentials
5. **Enable HTTPS** - For secure token transmission

## 📚 API Endpoints

### Login
```
POST /api/auth/login
Body: { username: "admin", password: "admin123" }
Response: { token, username, message }
```

### Verify Token
```
GET /api/auth/verify
Header: Authorization: Bearer <token>
Response: { valid: true, user: {...} }
```

## 🎨 Features Overview

| Feature | Status | Location |
|---------|--------|----------|
| Admin Login | ✅ Complete | /admin |
| JWT Auth | ✅ Complete | /api/auth/* |
| Protected Routes | ✅ Complete | middleware.ts |
| Dashboard Layout | ✅ Complete | /dashboard/layout.tsx |
| Header with Status | ✅ Complete | DashboardHeader.tsx |
| Sidebar Navigation | ✅ Complete | DashboardSidebar.tsx |
| Contact Enquiries | ✅ Complete | /dashboard/contact-enquiry |
| Newsletter Enquiries | ✅ Complete | /dashboard/newsletter-enquiry |
| Responsive Design | ✅ Complete | All pages |
| Demo Data | ✅ Complete | Both enquiry pages |

## 🆘 Troubleshooting

### Build failing?
```bash
npm install
npm run build
```

### Port 3000 already in use?
```bash
lsof -i :3000  # Check what's running
kill -9 <PID>  # Kill the process
npm run dev    # Restart
```

### Styling not showing?
Clear cache and rebuild:
```bash
rm -rf .next
npm run build
```

### Login not working?
- Check if API is running (should see POST logs in terminal)
- Verify credentials: `admin` / `admin123`
- Check browser console for errors

---

## 📞 Support

For any questions or issues, refer to `ADMIN_DASHBOARD_README.md` for detailed documentation.

**Happy coding! 🎉**
