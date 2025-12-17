'use client';

import { FaChartBar, FaEnvelope, FaNewspaper } from 'react-icons/fa';
import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Total Enquiries',
      value: '42',
      icon: <FaEnvelope className="w-8 h-8 text-black" />,
      bgColor: 'bg-gray-100',
    },
    {
      title: 'Contact Messages',
      value: '28',
      icon: <FaChartBar className="w-8 h-8 text-black" />,
      bgColor: 'bg-gray-100',
    },
    {
      title: 'Newsletter Subscribers',
      value: '156',
      icon: <FaNewspaper className="w-8 h-8 text-black" />,
      bgColor: 'bg-gray-100',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-black">Welcome to Your Dashboard</h1>
        <p className="text-gray-700 mt-2">Manage all your enquiries and communications in one place</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`${stat.bgColor} rounded-lg p-6 border border-gray-300 hover:shadow-lg transition duration-200`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-700 text-sm font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-black mt-2">{stat.value}</p>
              </div>
              <div className="p-3 bg-white rounded-full border border-gray-300">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-300 p-6">
        <h2 className="text-xl font-bold text-black mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/dashboard/contact-enquiry"
            className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-black transition duration-200"
          >
            <FaEnvelope className="w-6 h-6 text-black" />
            <div>
              <p className="font-semibold text-black">View Contact Enquiries</p>
              <p className="text-sm text-gray-700">Check all contact messages</p>
            </div>
          </Link>
          <Link
            href="/dashboard/newsletter-enquiry"
            className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-black transition duration-200"
          >
            <FaNewspaper className="w-6 h-6 text-black" />
            <div>
              <p className="font-semibold text-black">View Newsletter Enquiries</p>
              <p className="text-sm text-gray-700">Manage newsletter subscriptions</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Demo Info */}
      <div className="bg-gray-100 border border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-bold text-black mb-2">Demo Information</h3>
        <p className="text-gray-800 text-sm">
          This is a demo dashboard with sample data. All features are fully functional and integrated with JWT authentication. Navigate through the sidebar to access different sections.
        </p>
      </div>
    </div>
  );
}
