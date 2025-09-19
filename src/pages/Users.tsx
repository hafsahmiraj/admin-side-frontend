import { useState } from 'react';
import { 
  Search, 
  Plus,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Layout from '../components/Layout';
import './Users.css';
import './Dashboard.css';

const Users = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 10;

  const tabs = ['All', 'Owners', 'Contractors'];

  const usersData = [
    { id: '#12345', name: 'Liam Carter', role: 'Owner', contact: 'liam.carter@example.com', kycStatus: 'Verified' },
    { id: '#12346', name: 'Olivia Bennett', role: 'Contractor', contact: 'olivia.bennett@example.com', kycStatus: 'Pending' },
    { id: '#12347', name: 'Noah Thompson', role: 'Owner', contact: 'noah.thompson@example.com', kycStatus: 'Verified' },
    { id: '#12348', name: 'Ava Harper', role: 'Contractor', contact: 'ava.harper@example.com', kycStatus: 'Verified' },
    { id: '#12349', name: 'Ethan Hayes', role: 'Owner', contact: 'ethan.hayes@example.com', kycStatus: 'Pending' },
    { id: '#12350', name: 'Isabella Foster', role: 'Contractor', contact: 'isabella.foster@example.com', kycStatus: 'Verified' },
    { id: '#12351', name: 'Mason Reed', role: 'Owner', contact: 'mason.reed@example.com', kycStatus: 'Verified' },
    { id: '#12352', name: 'Sophia Coleman', role: 'Contractor', contact: 'sophia.coleman@example.com', kycStatus: 'Pending' },
    { id: '#12353', name: 'Logan Price', role: 'Owner', contact: 'logan.price@example.com', kycStatus: 'Verified' },
    { id: '#12354', name: 'Mia Hughes', role: 'Contractor', contact: 'mia.hughes@example.com', kycStatus: 'Verified' },
  ];

  const filteredUsers = usersData.filter(user => {
    const matchesTab = activeTab === 'All' || user.role === activeTab.slice(0, -1);
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.contact.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Layout title="Users" subtitle="Manage platform users and their accounts">
      <div className="users-container">
        <div className="users-header">
          <div className="users-header-content">
            <div className="users-header-right">
              <button className="users-add-button">
                <Plus className="users-add-icon" />
                Add User
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="users-content">
          {/* Tabs */}
          <div className="users-tabs">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`users-tab ${activeTab === tab ? 'users-tab-active' : 'users-tab-inactive'}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="users-search-container">
            <div className="users-search-wrapper">
              <Search className="users-search-icon" />
              <input
                type="text"
                placeholder="Search by name, email, or phone"
                className="users-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Table */}
          <div className="users-table-container">
            <div className="users-table-wrapper">
              <table className="users-table">
                <thead className="users-table-header">
                  <tr>
                    <th className="users-table-header-cell">User ID</th>
                    <th className="users-table-header-cell">Name</th>
                    <th className="users-table-header-cell">Role</th>
                    <th className="users-table-header-cell">Contact</th>
                    <th className="users-table-header-cell">KYC Status</th>
                    <th className="users-table-header-cell">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.map((user, index) => (
                    <tr key={index} className="users-table-row">
                      <td className="users-table-cell users-id">{user.id}</td>
                      <td className="users-table-cell users-name">{user.name}</td>
                      <td className="users-table-cell">
                        <span className={`users-role ${user.role.toLowerCase()}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="users-table-cell users-contact">{user.contact}</td>
                      <td className="users-table-cell">
                        <span className={`users-status ${user.kycStatus.toLowerCase()}`}>
                          {user.kycStatus}
                        </span>
                      </td>
                      <td className="users-table-cell">
                        <button className="users-view-button">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="users-pagination">
            <div className="users-pagination-info">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredUsers.length)} of {filteredUsers.length} results
            </div>
            <div className="users-pagination-controls">
              <button
                className="users-pagination-button"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="users-pagination-icon" />
                Previous
              </button>
              <div className="users-pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`users-pagination-number ${currentPage === page ? 'active' : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                className="users-pagination-button"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="users-pagination-icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Users;
