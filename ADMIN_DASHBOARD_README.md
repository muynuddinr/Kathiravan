# Admin Dashboard with JWT Authentication

A beautiful, secure admin dashboard built with Next.js, TypeScript, Tailwind CSS, and JWT authentication.

## Features

✅ **JWT Authentication** - Secure login with jsonwebtoken
✅ **Admin Login Page** - Beautiful login form at `/admin`
✅ **Protected Dashboard** - Routes protected with middleware
✅ **Dashboard Layout** - Sidebar and header with navigation
✅ **Contact Enquiry Page** - Manage contact form submissions
✅ **Newsletter Enquiry Page** - Manage newsletter subscribers
✅ **Real-time Date/Time** - Live clock in dashboard header
✅ **Server/Database Status** - Connection indicators
✅ **Responsive Design** - Mobile-friendly interface
✅ **Demo Data** - Pre-populated sample data

## Installation & Setup

### 1. Install Dependencies
All required packages have been installed:
```bash
npm install
```

### 2. Environment Variables
Create a `.env.local` file in the root directory:
```
JWT_SECRET=your-secret-key-change-in-production
```

### 3. Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Routes & Features

### Admin Login Page
- **URL**: `/admin`
- **Features**:
  - Username/Password authentication
  - JWT token generation
  - Beautiful gradient UI
  - Demo credentials display

**Demo Credentials**:
- Username: `admin`
- Password: `admin123`

### Dashboard (`/dashboard`)
Protected route requiring valid JWT token. Features:
- **Header**: Date/time, admin info, server/database status
- **Sidebar**: Navigation menu with all dashboard routes
- **Main Dashboard**: 
  - Overview statistics
  - Quick action buttons
  - Responsive grid layout

### Dashboard Routes

#### 1. Contact Enquiry (`/dashboard/contact-enquiry`)
- View all contact form submissions
- Search functionality
- View detailed enquiry messages
- Delete enquiries
- Status tracking (New, Pending, Resolved)

#### 2. Newsletter Enquiry (`/dashboard/newsletter-enquiry`)
- Manage newsletter subscribers
- View subscription statistics
- Search subscribers
- Active/Unsubscribed status
- Export functionality (UI ready)

## Authentication Flow

### Login Process
1. User visits `/admin`
2. Enters username and password
3. API request sent to `/api/auth/login`
4. Server validates credentials
5. JWT token generated and returned
6. Token stored in localStorage
7. User redirected to `/dashboard`

### Protected Routes
- Middleware checks for valid JWT token
- Token verified on each dashboard request
- Invalid/expired tokens redirect to `/admin`

### Logout
- Remove token from localStorage
- Clear authentication cookies
- Redirect to `/admin`

## API Endpoints

### POST `/api/auth/login`
**Request Body**:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "username": "admin",
  "message": "Login successful"
}
```

### GET `/api/auth/verify`
**Headers**:
```
Authorization: Bearer <token>
```

**Response**:
```json
{
  "valid": true,
  "user": {
    "username": "admin",
    "role": "admin"
  }
}
```

## File Structure

```
src/
├── app/
│   ├── admin/
│   │   └── page.tsx              # Admin login page
│   ├── api/
│   │   └── auth/
│   │       ├── login/
│   │       │   └── route.ts       # Login endpoint
│   │       └── verify/
│   │           └── route.ts       # Token verification
│   ├── dashboard/
│   │   ├── layout.tsx             # Dashboard layout
│   │   ├── page.tsx               # Dashboard home
│   │   ├── contact-enquiry/
│   │   │   └── page.tsx           # Contact enquiries page
│   │   └── newsletter-enquiry/
│   │       └── page.tsx           # Newsletter enquiries page
│   └── Components/
│       ├── DashboardHeader.tsx     # Header with date/time/status
│       └── DashboardSidebar.tsx    # Navigation sidebar
├── middleware.ts                  # Authentication middleware
└── package.json
```

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Icons** - Icon library
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing

## Security Features

- ✅ JWT token-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes with middleware
- ✅ Token expiration (24 hours)
- ✅ Secure header verification

## Development Notes

### To Update Admin Credentials

Edit `/src/app/api/auth/login/route.ts`:
```typescript
// Hash new password using bcryptjs
const hashedPassword = await bcrypt.hash('newpassword', 10);
// Use the hash in ADMIN_USER
```

### To Add More Dashboard Pages

1. Create new folder in `/app/dashboard/`
2. Add `page.tsx` file
3. Update sidebar navigation in `DashboardSidebar.tsx`

### To Customize Demo Data

Edit the demo data arrays in:
- `/app/dashboard/contact-enquiry/page.tsx` (enquiries state)
- `/app/dashboard/newsletter-enquiry/page.tsx` (subscribers state)

## Demo Data

### Contact Enquiries
- 4 sample contact submissions with various statuses
- Full details: name, email, subject, message, date, status

### Newsletter Subscribers
- 6 sample subscribers with subscription dates
- Mix of active and unsubscribed statuses

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Production Deployment

Before deploying to production:

1. **Update JWT_SECRET** in environment variables
2. **Connect to real database** for enquiries/subscribers
3. **Update demo credentials** with proper admin account
4. **Enable HTTPS** for secure token transmission
5. **Add rate limiting** to API endpoints
6. **Implement logging** for audit trails
7. **Set up environment-specific configs**

## Troubleshooting

### "Token expired" on dashboard
- Login again to get a fresh token
- Check that JWT_SECRET matches between login and verify endpoints

### Build errors
- Ensure all dependencies are installed: `npm install`
- Clear cache: `rm -rf .next && npm run build`

### Styling issues
- Check that Tailwind CSS is properly configured
- Verify `postcss.config.mjs` and `tailwind.config.js` exist

## Future Enhancements

- [ ] Real database integration (MongoDB/PostgreSQL)
- [ ] Email notifications for enquiries
- [ ] Enquiry response system
- [ ] Bulk operations (delete, export)
- [ ] User activity logs
- [ ] Dashboard analytics
- [ ] Multi-admin support
- [ ] Two-factor authentication

## License

MIT - Feel free to use for your projects

## Support

For issues or questions, contact: moin@example.com

---

**Made with ❤️ by Moin**
Admin Dashboard v1.0.0
