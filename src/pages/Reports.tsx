import { useState } from 'react';
import {
  FileText,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import Layout from '../components/Layout';
import './Reports.css';

const Reports = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 10;

  const reportsData = [
    {
      id: '#12345',
      submittedBy: 'Sarah Johnson',
      reportedUserListing: 'User: Alex Thompson',
      reason: 'Equipment Damage',
      date: '2024-07-26',
      status: 'Open',
    },
    {
      id: '#67890',
      submittedBy: 'Michael Brown',
      reportedUserListing: 'Listing: Excavator',
      reason: 'Late Return',
      date: '2024-07-25',
      status: 'Resolved',
    },
    {
      id: '#24680',
      submittedBy: 'Emily White',
      reportedUserListing: 'User: David Green',
      reason: 'Payment Dispute',
      date: '2024-07-24',
      status: 'Open',
    },
    {
      id: '#13579',
      submittedBy: 'Robert Clark',
      reportedUserListing: 'Listing: Bulldozer',
      reason: 'Equipment Malfunction',
      date: '2024-07-23',
      status: 'Resolved',
    },
    {
      id: '#98765',
      submittedBy: 'Olivia Davis',
      reportedUserListing: 'User: Chris Evans',
      reason: 'Safety Violation',
      date: '2024-07-22',
      status: 'Open',
    },
    {
      id: '#56789',
      submittedBy: 'James Wilson',
      reportedUserListing: 'Listing: Crane',
      reason: 'Fraudulent Activity',
      date: '2024-07-21',
      status: 'Under Review',
    },
    {
      id: '#34567',
      submittedBy: 'Lisa Martinez',
      reportedUserListing: 'User: Mark Johnson',
      reason: 'Harassment',
      date: '2024-07-20',
      status: 'Resolved',
    },
    {
      id: '#78901',
      submittedBy: 'Daniel Anderson',
      reportedUserListing: 'Listing: Loader',
      reason: 'False Advertisement',
      date: '2024-07-19',
      status: 'Open',
    },
  ];

  const filteredReports = reportsData.filter((report) => {
    const matchesStatus =
      statusFilter === 'All' || report.status === statusFilter;
    const matchesSearch =
      report.submittedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.reportedUserListing
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      report.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedReports = filteredReports.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <Layout title="Reports" subtitle="Reports and Disputes">
      <div className="reports-container">
        {/* Header */}
        <div className="reports-header">
          <div className="reports-header-content">
            <div className="reports-header-left">
             
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="reports-content">
          {/* Table */}
          <div className="reports-table-container">
            <div className="reports-table-wrapper">
              <table className="reports-table">
                <thead className="reports-table-header">
                  <tr>
                    <th className="reports-table-header-cell">Report ID</th>
                    <th className="reports-table-header-cell">Submitted By</th>
                    <th className="reports-table-header-cell">
                      Reported User/Listing
                    </th>
                    <th className="reports-table-header-cell">Reason</th>
                    <th className="reports-table-header-cell">Date</th>
                    <th className="reports-table-header-cell">Status</th>
                    <th className="reports-table-header-cell">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedReports.map((report, index) => (
                    <tr key={index} className="reports-table-row">
                      <td className="reports-table-cell reports-id">
                        {report.id}
                      </td>
                      <td className="reports-table-cell reports-submitter">
                        {report.submittedBy}
                      </td>
                      <td className="reports-table-cell reports-reported">
                        {report.reportedUserListing}
                      </td>
                      <td className="reports-table-cell reports-reason">
                        {report.reason}
                      </td>
                      <td className="reports-table-cell reports-date">
                        {report.date}
                      </td>
                      <td className="reports-table-cell">
                        <span
                          className={`reports-status ${report.status
                            .toLowerCase()
                            .replace(' ', '-')}`}
                        >
                          {report.status}
                        </span>
                      </td>
                      <td className="reports-table-cell">
                        <button className="reports-view-button">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="reports-pagination">
            <div className="reports-pagination-info">
              Showing {startIndex + 1} to{' '}
              {Math.min(startIndex + itemsPerPage, filteredReports.length)} of{' '}
              {filteredReports.length} results
            </div>
            <div className="reports-pagination-controls">
              <button
                className="reports-pagination-button"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="reports-pagination-icon" />
                Previous
              </button>
              <div className="reports-pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={`reports-pagination-number ${
                        currentPage === page ? 'active' : ''
                      }`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>
              <button
                className="reports-pagination-button"
                onClick={() =>
                  setCurrentPage(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="reports-pagination-icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;
