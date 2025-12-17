'use client';

import { useState } from 'react';
import { FaTrash, FaEnvelope, FaCheckCircle, FaSearch } from 'react-icons/fa';

export default function NewsletterEnquiry() {
  const [searchTerm, setSearchTerm] = useState('');

  const [subscribers, setSubscribers] = useState([
    {
      id: 1,
      email: 'user1@example.com',
      name: 'Alice Brown',
      subscribeDate: '2024-11-20',
      status: 'Active',
    },
    {
      id: 2,
      email: 'user2@example.com',
      name: 'Bob Wilson',
      subscribeDate: '2024-11-18',
      status: 'Active',
    },
    {
      id: 3,
      email: 'user3@example.com',
      name: 'Carol Davis',
      subscribeDate: '2024-11-15',
      status: 'Active',
    },
    {
      id: 4,
      email: 'user4@example.com',
      name: 'David Lee',
      subscribeDate: '2024-11-10',
      status: 'Unsubscribed',
    },
    {
      id: 5,
      email: 'user5@example.com',
      name: 'Emma Taylor',
      subscribeDate: '2024-11-08',
      status: 'Active',
    },
    {
      id: 6,
      email: 'user6@example.com',
      name: 'Frank Martin',
      subscribeDate: '2024-11-05',
      status: 'Active',
    },
  ]);

  const filteredSubscribers = subscribers.filter(
    (subscriber) =>
      subscriber.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subscriber.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: number) => {
    setSubscribers(subscribers.filter((s) => s.id !== id));
  };

  const activeCount = subscribers.filter((s) => s.status === 'Active').length;
  const totalCount = subscribers.length;

  const getStatusColor = (status: string) => {
    return status === 'Active'
      ? 'bg-gray-200 text-black'
      : 'bg-gray-300 text-black';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-black">Newsletter Enquiries</h1>
        <p className="text-gray-700 mt-2">Manage newsletter subscriptions and subscribers</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-100 rounded-lg p-6 border border-gray-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-800 text-sm font-medium">Total Subscribers</p>
              <p className="text-3xl font-bold text-black mt-2">{totalCount}</p>
            </div>
            <FaEnvelope className="w-12 h-12 text-gray-400 opacity-50" />
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-6 border border-gray-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-800 text-sm font-medium">Active Subscribers</p>
              <p className="text-3xl font-bold text-black mt-2">{activeCount}</p>
            </div>
            <FaCheckCircle className="w-12 h-12 text-gray-400 opacity-50" />
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <FaSearch className="absolute left-3 top-3 text-gray-500" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      {/* Subscribers Table */}
      <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-300">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Subscribe Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubscribers.length > 0 ? (
                filteredSubscribers.map((subscriber) => (
                  <tr key={subscriber.id} className="border-b border-gray-300 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-black">{subscriber.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{subscriber.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{subscriber.subscribeDate}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(subscriber.status)}`}>
                        {subscriber.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(subscriber.id)}
                        className="p-2 text-black hover:bg-gray-200 rounded-lg transition"
                        title="Remove subscriber"
                      >
                        <FaTrash size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-700">
                    No subscribers found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export Section */}
      <div className="bg-gray-100 border border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-bold text-black mb-4">Export Options</h3>
        <p className="text-gray-800 text-sm mb-4">
          Export your subscriber list for newsletters or marketing campaigns.
        </p>
        <button className="bg-black hover:bg-gray-900 text-white px-4 py-2 rounded-lg font-medium transition">
          Export as CSV
        </button>
      </div>
    </div>
  );
}
