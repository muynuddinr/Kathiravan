'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaEnvelope, FaNewspaper } from 'react-icons/fa';

export default function DashboardSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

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
  ];

  return (
    <aside className="w-64 bg-black text-white h-screen sticky top-0 overflow-y-auto">
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-2xl font-bold text-white">Admin Panel</h2>
        <p className="text-xs text-gray-400 mt-1">Welcome, Moin</p>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition duration-200 ${
                  isActive(item.href)
                    ? 'bg-white text-black'
                    : 'text-gray-300 hover:bg-gray-900'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute bottom-0 w-full p-4 border-t border-gray-800 bg-gray-950">
        <div className="text-xs text-gray-400 space-y-1">
          <p>© 2024 Admin Dashboard</p>
          <p>Version 1.0.0</p>
        </div>
      </div>
    </aside>
  );
}
