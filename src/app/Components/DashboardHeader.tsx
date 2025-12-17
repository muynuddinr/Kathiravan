'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaSignOutAlt, FaServer, FaDatabase } from 'react-icons/fa';

export default function DashboardHeader() {
  const router = useRouter();
  const [dateTime, setDateTime] = useState('');
  const [serverStatus, setServerStatus] = useState('Connected');
  const [dbStatus, setDbStatus] = useState('Connected');
  const [admin, setAdmin] = useState('Moin');

  useEffect(() => {
    // Update date and time every second
    const updateDateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setDateTime(formatted);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    document.cookie = 'adminToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    router.push('/admin');
  };

  return (
    <header className="bg-white border-b border-gray-300 sticky top-0 z-40 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Title */}
          <div>
            <h1 className="text-2xl font-bold text-black">Dashboard</h1>
            <p className="text-sm text-gray-700">{dateTime}</p>
          </div>

          {/* Right side - Status and Actions */}
          <div className="flex items-center gap-6">
            {/* Admin Details */}
            <div className="text-right">
              <p className="text-sm font-medium text-black">Admin: {admin}</p>
              <p className="text-xs text-gray-700">Super Admin</p>
            </div>

            {/* Status Indicators */}
            <div className="flex items-center gap-4 border-l border-r border-gray-300 px-4 py-2">
              <div className="flex items-center gap-2">
                <FaServer className="text-black" />
                <div>
                  <p className="text-xs font-medium text-gray-700">Server</p>
                  <p className="text-xs text-black font-semibold">{serverStatus}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <FaDatabase className="text-black" />
                <div>
                  <p className="text-xs font-medium text-gray-700">Database</p>
                  <p className="text-xs text-black font-semibold">{dbStatus}</p>
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-black hover:bg-gray-900 text-white px-4 py-2 rounded-lg transition duration-200 font-medium text-sm"
            >
              <FaSignOutAlt size={16} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
