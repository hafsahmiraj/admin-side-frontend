import { useState } from 'react';
import { 
  Search, 
  Eye,
  Check,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Layout from '../components/Layout';
import './KYC.css';

const KYC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 10;

  const tabs = ['All', 'Pending', 'Verified', 'Rejected'];

  const kycData = [
    { 
      id: '#12345', 
      name: 'Ethan Carter', 
      role: 'Equipment Owner', 
      submissionDate: '2024-01-15', 
      status: 'Pending' 
    },
    { 
      id: '#67890', 
      name: 'Olivia Bennett', 
      role: 'Equipment Renter', 
      submissionDate: '2024-02-20', 
      status: 'Verified' 
    },
    { 
      id: '#24680', 
      name: 'Noah Thompson', 
      role: 'Equipment Owner', 
      submissionDate: '2024-03-10', 
      status: 'Rejected' 
    },
    { 
      id: '#13579', 
      name: 'Ava Harper', 
      role: 'Equipment Renter', 
      submissionDate: '2024-04-05', 
      status: 'Pending' 
    },
    { 
      id: '#98765', 
      name: 'Liam Foster', 
      role: 'Equipment Owner', 
      submissionDate: '2024-05-01', 
      status: 'Verified' 
    },
    { 
      id: '#11111', 
      name: 'Emma Wilson', 
      role: 'Equipment Renter', 
      submissionDate: '2024-05-15', 
      status: 'Pending' 
    },
    { 
      id: '#22222', 
      name: 'James Brown', 
      role: 'Equipment Owner', 
      submissionDate: '2024-06-01', 
      status: 'Verified' 
    },
    { 
      id: '#33333', 
      name: 'Sarah Davis', 
      role: 'Equipment Renter', 
      submissionDate: '2024-06-10', 
      status: 'Rejected' 
    },
    { 
      id: '#44444', 
      name: 'Michael Johnson', 
      role: 'Equipment Owner', 
      submissionDate: '2024-06-20', 
      status: 'Pending' 
    },
    { 
      id: '#55555', 
      name: 'Lisa Anderson', 
      role: 'Equipment Renter', 
      submissionDate: '2024-07-01', 
      status: 'Verified' 
    },
  ];

  const filteredKYC = kycData.filter(kyc => {
    const matchesTab = activeTab === 'All' || kyc.status === activeTab;
    const matchesSearch = kyc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         kyc.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         kyc.role.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const totalPages = Math.ceil(filteredKYC.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedKYC = filteredKYC.slice(startIndex, startIndex + itemsPerPage);

  const handleApprove = (id: string) => {
    console.log('Approve KYC:', id);
    // Add your approve logic here
  };

  const handleReject = (id: string) => {
    console.log('Reject KYC:', id);
    // Add your reject logic here
  };

  const handleViewDocuments = (id: string) => {
    console.log('View documents for:', id);
    // Add your view documents logic here
  };

  return (
    <Layout title="KYC Verification" subtitle="Manage and review user verification documents">
      <div className="kyc-container">
        <div className="kyc-content">
          {/* Tabs */}
          <div className="kyc-tabs">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`kyc-tab ${activeTab === tab ? 'kyc-tab-active' : 'kyc-tab-inactive'}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="kyc-search-container">
            <div className="kyc-search-wrapper">
              <Search className="kyc-search-icon" />
              <input
                type="text"
                placeholder="Search by name, ID, or role"
                className="kyc-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Table */}
          <div className="kyc-table-container">
            <div className="kyc-table-wrapper">
                <table className="kyc-table">
                  <thead className="kyc-table-header">
                    <tr>
                      <th className="kyc-table-header-cell">User ID</th>
                      <th className="kyc-table-header-cell">Name</th>
                      <th className="kyc-table-header-cell">Role</th>
                      <th className="kyc-table-header-cell">Submission Date</th>
                      <th className="kyc-table-header-cell">KYC Status</th>
                      <th className="kyc-table-header-cell">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedKYC.map((kyc, index) => (
                      <tr key={index} className="kyc-table-row">
                        <td className="kyc-table-cell kyc-id">{kyc.id}</td>
                        <td className="kyc-table-cell kyc-name">{kyc.name}</td>
                        <td className="kyc-table-cell">
                          <span className="kyc-role">
                            {kyc.role}
                          </span>
                        </td>
                        <td className="kyc-table-cell kyc-date">{kyc.submissionDate}</td>
                        <td className="kyc-table-cell">
                          <span className={`kyc-status ${kyc.status.toLowerCase()}`}>
                            {kyc.status}
                          </span>
                        </td>
                        <td className="kyc-table-cell">
                          <div className="kyc-actions">
                            <button 
                              className="kyc-action-button view"
                              onClick={() => handleViewDocuments(kyc.id)}
                              title="View Documents"
                            >
                              <Eye className="kyc-action-icon" />
                              View Documents
                            </button>
                            {kyc.status === 'Pending' && (
                              <>
                                <span className="kyc-action-separator">|</span>
                                <button 
                                  className="kyc-action-button approve"
                                  onClick={() => handleApprove(kyc.id)}
                                  title="Approve"
                                >
                                  <Check className="kyc-action-icon" />
                                  Approve
                                </button>
                                <span className="kyc-action-separator">|</span>
                                <button 
                                  className="kyc-action-button reject"
                                  onClick={() => handleReject(kyc.id)}
                                  title="Reject"
                                >
                                  <X className="kyc-action-icon" />
                                  Reject
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="kyc-pagination">
              <div className="kyc-pagination-info">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredKYC.length)} of {filteredKYC.length} results
              </div>
              <div className="kyc-pagination-controls">
                <button
                  className="kyc-pagination-button"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="kyc-pagination-icon" />
                  Previous
                </button>
                <div className="kyc-pagination-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`kyc-pagination-number ${currentPage === page ? 'active' : ''}`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  className="kyc-pagination-button"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="kyc-pagination-icon" />
                </button>
              </div>
            </div>
          </div>
        </div>
    </Layout>
  );
};

export default KYC;
