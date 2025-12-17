# Admin Dashboard - Code Examples & Customization Guide

## 🔧 Common Customizations

### 1. Change Admin Name

**File**: `src/app/Components/DashboardHeader.tsx` (Line ~32)

**Current**:
```typescript
const [admin, setAdmin] = useState('Moin');
```

**To change to your name**:
```typescript
const [admin, setAdmin] = useState('Your Name');
```

**Also update in**: `src/app/Components/DashboardSidebar.tsx` (Line ~42)

---

### 2. Update Admin Login Credentials

**File**: `src/app/api/auth/login/route.ts`

#### Step 1: Generate Password Hash

```typescript
// Use this code to generate bcrypt hash for new password
import bcrypt from 'bcryptjs';

// Run this once to get the hash:
const newPassword = 'yourNewPassword123';
const hashedPassword = await bcrypt.hash(newPassword, 10);
console.log(hashedPassword);
```

#### Step 2: Update Credentials

```typescript
const ADMIN_USER = {
  username: 'newadmin',
  password: '$2a$10$[paste-your-hash-here]', // paste the hash from step 1
};
```

---

### 3. Add More Admin Users

**File**: `src/app/api/auth/login/route.ts`

Replace single user with array:

```typescript
const ADMIN_USERS = [
  {
    username: 'admin',
    password: '$2a$10$kVmlLqKDWVDnH.BhJ3D2O.dVnTBLzPX8v.8gvCqvEm8Ys3h.wm3S2', // admin123
    name: 'Moin',
    role: 'super_admin',
  },
  {
    username: 'moin2',
    password: '$2a$10$[hash-for-password2]',
    name: 'Second Admin',
    role: 'admin',
  },
];

// Then update validation:
const user = ADMIN_USERS.find(u => u.username === username);
if (!user || !await bcrypt.compare(password, user.password)) {
  return NextResponse.json(
    { message: 'Invalid credentials' },
    { status: 401 }
  );
}

// Update JWT payload:
const token = jwt.sign(
  {
    username: user.username,
    name: user.name,
    role: user.role,
  },
  JWT_SECRET,
  { expiresIn: '24h' }
);
```

---

### 4. Add New Sidebar Routes

**File**: `src/app/Components/DashboardSidebar.tsx`

Update the `menuItems` array:

```typescript
const menuItems = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: <FaHome className="w-5 h-5" />,
  },
  {
    label: 'Contact Enquiry',
    href: '/dashboard/contact-enquiry',
    icon: <FaEnvelope className="w-5 h-5" />,
  },
  {
    label: 'Newsletter Enquiry',
    href: '/dashboard/newsletter-enquiry',
    icon: <FaNewspaper className="w-5 h-5" />,
  },
  // ADD NEW ROUTE HERE:
  {
    label: 'User Management',
    href: '/dashboard/users',
    icon: <FaUsers className="w-5 h-5" />, // Import FaUsers from react-icons/fa
  },
];
```

---

### 5. Update Demo Data

**File**: `src/app/dashboard/contact-enquiry/page.tsx`

Update the `enquiries` state:

```typescript
const [enquiries, setEnquiries] = useState([
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    subject: 'Website Inquiry',
    message: 'Your custom message here...',
    date: '2024-12-15',
    status: 'New',
  },
  // Add more enquiries as needed...
]);
```

---

### 6. Change Dashboard Colors

**File**: Any component file

Find Tailwind classes and modify:

```typescript
// Change from blue to purple:
// FROM:
<button className="bg-blue-600 hover:bg-blue-700">
// TO:
<button className="bg-purple-600 hover:bg-purple-700">

// Common color options:
bg-blue-600, bg-purple-600, bg-red-600, bg-green-600,
bg-yellow-600, bg-indigo-600, bg-pink-600, bg-orange-600
```

---

### 7. Extend Dashboard Home Page

**File**: `src/app/dashboard/page.tsx`

Add new statistics card:

```typescript
const stats = [
  // ... existing cards ...
  {
    title: 'Pending Tasks',
    value: '12',
    icon: <FaCheckSquare className="w-8 h-8 text-orange-500" />,
    bgColor: 'bg-orange-50',
  },
];
```

---

### 8. Update Header Status Indicators

**File**: `src/app/Components/DashboardHeader.tsx`

```typescript
// Change status values:
const [serverStatus, setServerStatus] = useState('Connected'); // or 'Disconnected'
const [dbStatus, setDbStatus] = useState('Connected'); // or 'Disconnected'

// Add real API check:
useEffect(() => {
  const checkStatus = async () => {
    try {
      const response = await fetch('/api/health');
      setServerStatus(response.ok ? 'Connected' : 'Disconnected');
    } catch {
      setServerStatus('Disconnected');
    }
  };

  checkStatus();
  const interval = setInterval(checkStatus, 5000); // Check every 5 seconds
  return () => clearInterval(interval);
}, []);
```

---

### 9. Add Search to Any Page

Copy this pattern:

```typescript
const [searchTerm, setSearchTerm] = useState('');

// Filter data based on search:
const filtered = yourData.filter(item =>
  item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  item.email.toLowerCase().includes(searchTerm.toLowerCase())
);

// In JSX:
<input
  type="text"
  placeholder="Search..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
/>
```

---

### 10. Create New Dashboard Page

**Step 1**: Create folder
```
src/app/dashboard/new-page/
```

**Step 2**: Create `page.tsx`
```typescript
'use client';

export default function NewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">New Page Title</h1>
        <p className="text-gray-600 mt-2">Description here</p>
      </div>

      {/* Your content here */}
    </div>
  );
}
```

**Step 3**: Add to sidebar in `DashboardSidebar.tsx`

---

## 🔌 API Integration Examples

### Fetch Enquiries from API

```typescript
useEffect(() => {
  const fetchEnquiries = async () => {
    try {
      const response = await fetch('/api/enquiries', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      const data = await response.json();
      setEnquiries(data);
    } catch (error) {
      console.error('Error fetching enquiries:', error);
    }
  };

  fetchEnquiries();
}, []);
```

### Create New Enquiry API

```typescript
const handleCreateEnquiry = async (enquiry) => {
  const response = await fetch('/api/enquiries', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
    },
    body: JSON.stringify(enquiry),
  });
  
  if (response.ok) {
    // Refetch enquiries
  }
};
```

---

## 📱 Responsive Design Tips

Add mobile menu toggle:

```typescript
const [sidebarOpen, setSidebarOpen] = useState(true);

<div className="flex h-screen">
  {/* Sidebar - hidden on mobile by default */}
  <aside className={`${sidebarOpen ? 'block' : 'hidden'} md:block w-64 bg-gray-900`}>
    {/* sidebar content */}
  </aside>

  {/* Main content */}
  <div className="flex-1">
    {/* Add toggle button in header */}
    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
      Menu
    </button>
  </div>
</div>
```

---

## 🎨 Available Icons from React Icons

Import from `react-icons/fa`:

```typescript
import {
  FaHome, FaEnvelope, FaNewspaper, FaUsers,
  FaCheckCircle, FaTrash, FaEye, FaSearch,
  FaSignOutAlt, FaServer, FaDatabase, FaChartBar
} from 'react-icons/fa';
```

Browse more at: https://react-icons.github.io/react-icons/fa

---

## 🧪 Testing

### Test Protected Routes

```typescript
// Before login - should redirect to /admin
window.location.href = 'http://localhost:3000/dashboard';

// After login - should load dashboard
// Token in localStorage: adminToken
```

### Test API Endpoints

```bash
# Test login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Test verify token
curl -X GET http://localhost:3000/api/auth/verify \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🔒 Security Best Practices

1. **Change JWT_SECRET in production**
   ```typescript
   // Add to .env.local
   JWT_SECRET=your-very-secure-random-string-min-32-chars
   ```

2. **Add rate limiting to login endpoint**
   ```typescript
   // Use express-rate-limit or similar package
   import rateLimit from 'express-rate-limit';
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 5 // limit each IP to 5 requests per windowMs
   });
   ```

3. **Validate all inputs**
   ```typescript
   if (!username || username.trim().length === 0) {
     return NextResponse.json(
       { message: 'Invalid username' },
       { status: 400 }
     );
   }
   ```

4. **Use HTTPS in production**
   - Secure tokens in transit
   - Enable secure cookie flag

---

## 📊 Database Integration Template

Replace demo data with real database:

```typescript
// Example: Contact Enquiry with Prisma
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET
export async function GET() {
  const enquiries = await prisma.enquiry.findMany();
  return NextResponse.json(enquiries);
}

// POST
export async function POST(request: NextRequest) {
  const data = await request.json();
  const enquiry = await prisma.enquiry.create({ data });
  return NextResponse.json(enquiry);
}

// DELETE
export async function DELETE(request: NextRequest) {
  const { id } = await request.json();
  await prisma.enquiry.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
```

---

## 🚀 Deployment Checklist

- [ ] Change JWT_SECRET
- [ ] Update admin credentials
- [ ] Connect to production database
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Configure email service
- [ ] Set up logging
- [ ] Add monitoring
- [ ] Configure backups
- [ ] Test all flows
- [ ] Update documentation

---

## 📚 Useful Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Icons**: https://react-icons.github.io/react-icons
- **Tailwind CSS**: https://tailwindcss.com/docs
- **JWT.io**: https://jwt.io
- **bcryptjs**: https://github.com/dcodeIO/bcrypt.js

---

**Keep building amazing things! 🚀**
