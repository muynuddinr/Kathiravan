'use client';

import { useState } from 'react';
import { FaTrash, FaEye, FaSearch } from 'react-icons/fa';

export default function ContactEnquiry() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);

  // Demo data
  const [enquiries, setEnquiries] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Website Inquiry',
      message: 'I am interested in your services and would like more information.',
      date: '2024-12-15',
      status: 'New',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      subject: 'Partnership Proposal',
      message: 'Would you be interested in a collaboration opportunity?',
      date: '2024-12-14',
      status: 'Pending',
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      subject: 'Support Request',
      message: 'I need help with my account settings.',
      date: '2024-12-13',
      status: 'Resolved',
    },
    {
      id: 4,
      name: 'Sarah Williams',
      email: 'sarah@example.com',
      subject: 'Feedback',
      message: 'Great work on the latest update!',
      date: '2024-12-12',
      status: 'New',
    },
  ]);

  const filteredEnquiries = enquiries.filter(
    (enquiry) =>
      enquiry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enquiry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enquiry.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: number) => {
    setEnquiries(enquiries.filter((e) => e.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New':
        return 'bg-gray-200 text-black';
      case 'Pending':
        return 'bg-gray-300 text-black';
      case 'Resolved':
        return 'bg-gray-100 text-black';
      default:
        return 'bg-gray-100 text-black';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-black">Contact Enquiries</h1>
        <p className="text-gray-700 mt-2">Manage and respond to contact form submissions</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <FaSearch className="absolute left-3 top-3 text-gray-500" />
        <input
          type="text"
          placeholder="Search by name, email, or subject..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      {/* Enquiries Table */}
      <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-300">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Subject</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEnquiries.length > 0 ? (
                filteredEnquiries.map((enquiry) => (
                  <tr key={enquiry.id} className="border-b border-gray-300 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-black">{enquiry.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{enquiry.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{enquiry.subject}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{enquiry.date}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(enquiry.status)}`}>
                        {enquiry.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedEmail(enquiry.email)}
                          className="p-2 text-black hover:bg-gray-200 rounded-lg transition"
                          title="View"
                        >
                          <FaEye size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(enquiry.id)}
                          className="p-2 text-black hover:bg-gray-200 rounded-lg transition"
                          title="Delete"
                        >
                          <FaTrash size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-700">
                    No enquiries found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedEmail && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full mx-4">
            {enquiries.find((e) => e.email === selectedEmail) && (
              <div>
                <h2 className="text-xl font-bold text-black mb-4">
                  {enquiries.find((e) => e.email === selectedEmail)?.subject}
                </h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-700">Name</p>
                    <p className="text-black font-medium">{enquiries.find((e) => e.email === selectedEmail)?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">Email</p>
                    <p className="text-black font-medium">{enquiries.find((e) => e.email === selectedEmail)?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">Message</p>
                    <p className="text-black mt-2 p-3 bg-gray-100 rounded-lg">{enquiries.find((e) => e.email === selectedEmail)?.message}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedEmail(null)}
                  className="mt-6 w-full bg-black hover:bg-gray-900 text-white py-2 rounded-lg font-medium"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
