import { useState } from 'react';
import {
  Home,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import './Listings.css';
import Layout from '../components/Layout'; // ✅ Make sure this path is correct in your project

const Listings = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('All');
  const [approvedFilter, setApprovedFilter] = useState('All');
  const [rejectedFilter, setRejectedFilter] = useState('All');
  const itemsPerPage = 10;

  const statusOptions = ['All', 'Pending', 'Approved', 'Rejected'];

  const listingsData = [
    { id: '#12345', owner: 'Robert Johnson', title: 'Excavator', price: '$200/day', status: 'Pending' },
    { id: '#67890', owner: 'Emily Carter', title: 'Bulldozer', price: '$300/day', status: 'Approved' },
    { id: '#11223', owner: 'David Lee', title: 'Crane', price: '$500/day', status: 'Rejected' },
    { id: '#44556', owner: 'Sarah Miller', title: 'Forklift', price: '$150/day', status: 'Approved' },
    { id: '#77889', owner: 'Michael Brown', title: 'Grader', price: '$250/day', status: 'Pending' },
    { id: '#99001', owner: 'Jessica Davis', title: 'Loader', price: '$180/day', status: 'Rejected' },
    { id: '#22334', owner: 'Christopher Wilson', title: 'Paver', price: '$350/day', status: 'Approved' },
    { id: '#55667', owner: 'Amanda Taylor', title: 'Roller', price: '$120/day', status: 'Pending' },
    { id: '#88990', owner: 'Daniel Anderson', title: 'Trencher', price: '$220/day', status: 'Rejected' },
    { id: '#11224', owner: 'Ashley Thomas', title: 'Backhoe', price: '$280/day', status: 'Approved' },
  ];

  const filteredListings = listingsData.filter(listing => {
    return statusFilter === 'All' || listing.status === statusFilter;
  });

  const totalPages = Math.ceil(filteredListings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedListings = filteredListings.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Layout title="Listings" subtitle="Manage all machinery listings on the platform">
      <div className="listings-container">
        {/* Header */}
        <div className="listings-header">
          <div className="listings-header-content">
            <div className="listings-header-left">
              <div className="listings-title-section">
            
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="listings-content">
          {/* Filters */}
          <div className="listings-filters">
            <div className="listings-filter-group">
              <div className="listings-filter">
                <button className={`listings-filter-button ${statusFilter === 'All' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('All')}>
                  All
                </button>
              </div>
              <div className="listings-filter">
                <button className={`listings-filter-button ${statusFilter === 'Pending' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('Pending')}>
                  Pending
                  <ChevronDown className="listings-filter-icon" />
                </button>
              </div>
              <div className="listings-filter">
                <button className={`listings-filter-button ${statusFilter === 'Approved' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('Approved')}>
                  Approved
                  <ChevronDown className="listings-filter-icon" />
                </button>
              </div>
              <div className="listings-filter">
                <button className={`listings-filter-button ${statusFilter === 'Rejected' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('Rejected')}>
                  Rejected
                  <ChevronDown className="listings-filter-icon" />
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="listings-table-container">
            <div className="listings-table-wrapper">
              <table className="listings-table">
                <thead className="listings-table-header">
                  <tr>
                    <th className="listings-table-header-cell">Machine ID</th>
                    <th className="listings-table-header-cell">Owner</th>
                    <th className="listings-table-header-cell">Title</th>
                    <th className="listings-table-header-cell">Price</th>
                    <th className="listings-table-header-cell">Status</th>
                    <th className="listings-table-header-cell">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedListings.map((listing, index) => (
                    <tr key={index} className="listings-table-row">
                      <td className="listings-table-cell listings-id">{listing.id}</td>
                      <td className="listings-table-cell listings-owner">{listing.owner}</td>
                      <td className="listings-table-cell listings-title">{listing.title}</td>
                      <td className="listings-table-cell listings-price">{listing.price}</td>
                      <td className="listings-table-cell">
                        <span className={`listings-status ${listing.status.toLowerCase()}`}>
                          {listing.status}
                        </span>
                      </td>
                      <td className="listings-table-cell">
                        <button className="listings-view-button">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="listings-pagination">
            <div className="listings-pagination-info">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredListings.length)} of {filteredListings.length} results
            </div>
            <div className="listings-pagination-controls">
              <button
                className="listings-pagination-button"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="listings-pagination-icon" />
                Previous
              </button>
              <div className="listings-pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`listings-pagination-number ${currentPage === page ? 'active' : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                className="listings-pagination-button"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="listings-pagination-icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Listings;
