import { useState } from 'react';
import { 
  Search, 
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download
} from 'lucide-react';
import Layout from '../components/Layout';
import './Transactions.css';

const Transactions = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 10;

  const transactionsData = [
    {
      id: 'TXN12345',
      contractorName: 'Alex Johnson',
      machineTitle: 'Excavator Model X',
      amount: '$5,000',
      date: '2024-07-26',
      status: 'Paid'
    },
    {
      id: 'TXN67890',
      contractorName: 'Emily Carter',
      machineTitle: 'Bulldozer Model Y',
      amount: '$7,500',
      date: '2024-07-25',
      status: 'Failed'
    },
    {
      id: 'TXN11223',
      contractorName: 'David Lee',
      machineTitle: 'Crane Model Z',
      amount: '$10,000',
      date: '2024-07-24',
      status: 'Paid'
    },
    {
      id: 'TXN33445',
      contractorName: 'Sophia Green',
      machineTitle: 'Loader Model A',
      amount: '$3,000',
      date: '2024-07-23',
      status: 'Paid'
    },
    {
      id: 'TXN55667',
      contractorName: 'Ryan Clark',
      machineTitle: 'Grader Model B',
      amount: '$4,500',
      date: '2024-07-22',
      status: 'Failed'
    },
    {
      id: 'TXN77889',
      contractorName: 'Olivia White',
      machineTitle: 'Backhoe Model C',
      amount: '$6,000',
      date: '2024-07-21',
      status: 'Paid'
    },
    {
      id: 'TXN99001',
      contractorName: 'Ethan Brown',
      machineTitle: 'Compactor Model D',
      amount: '$2,500',
      date: '2024-07-20',
      status: 'Paid'
    },
    {
      id: 'TXN22334',
      contractorName: 'Ava Taylor',
      machineTitle: 'Paver Model E',
      amount: '$8,000',
      date: '2024-07-19',
      status: 'Failed'
    },
    {
      id: 'TXN44556',
      contractorName: 'Noah Harris',
      machineTitle: 'Trencher Model F',
      amount: '$3,500',
      date: '2024-07-18',
      status: 'Paid'
    },
    {
      id: 'TXN66778',
      contractorName: 'Isabella King',
      machineTitle: 'Skid Steer Model G',
      amount: '$4,000',
      date: '2024-07-17',
      status: 'Paid'
    },
  ];

  const filteredTransactions = transactionsData.filter(transaction => {
    const matchesStatus = statusFilter === 'All' || transaction.status === statusFilter;
    const matchesSearch = transaction.contractorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.machineTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Layout title="Transactions" subtitle="Manage all transactions and payments">
      <div className="transactions-container">
        <div className="transactions-content">
          {/* Search and Filters */}
          <div className="transactions-search-container">
            <div className="transactions-search-wrapper">
              <Search className="transactions-search-icon" />
              <input
                type="text"
                placeholder="Search transactions"
                className="transactions-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="transactions-filter-group">
              <button className={`transactions-filter-button ${dateFilter === 'All' ? 'active' : ''}`}
                      onClick={() => setDateFilter('All')}>
                Date
                <ChevronDown className="transactions-filter-icon" />
              </button>
              <button className={`transactions-filter-button ${statusFilter === 'All' ? 'active' : ''}`}
                      onClick={() => setStatusFilter('All')}>
                Status
                <ChevronDown className="transactions-filter-icon" />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="transactions-table-container">
            <div className="transactions-table-wrapper">
              <table className="transactions-table">
                <thead className="transactions-table-header">
                  <tr>
                    <th className="transactions-table-header-cell">Transaction ID</th>
                    <th className="transactions-table-header-cell">Contractor Name</th>
                    <th className="transactions-table-header-cell">Machine Title</th>
                    <th className="transactions-table-header-cell">Amount</th>
                    <th className="transactions-table-header-cell">Date</th>
                    <th className="transactions-table-header-cell">Status</th>
                    <th className="transactions-table-header-cell">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedTransactions.map((transaction, index) => (
                    <tr key={index} className="transactions-table-row">
                      <td className="transactions-table-cell transaction-id">{transaction.id}</td>
                      <td className="transactions-table-cell transactions-contractor">{transaction.contractorName}</td>
                      <td className="transactions-table-cell transactions-machine">{transaction.machineTitle}</td>
                      <td className="transactions-table-cell transaction-amount">{transaction.amount}</td>
                      <td className="transactions-table-cell transactions-date">{transaction.date}</td>
                      <td className="transactions-table-cell">
                        <span className={`transaction-status ${transaction.status.toLowerCase()}`}>
                          {transaction.status}
                        </span>
                      </td>
                      <td className="transactions-table-cell">
                        <button className="transactions-view-button">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer with Export and Pagination */}
          <div className="transactions-footer">
            <div className="transactions-export-section">
              <button className="transactions-export-button">
                <Download className="transactions-export-icon" />
                Export to CSV
              </button>
            </div>
            
            <div className="transactions-pagination">
              <div className="transactions-pagination-info">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} results
              </div>
              <div className="transactions-pagination-controls">
                <button
                  className="transactions-pagination-button"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="transactions-pagination-icon" />
                  Previous
                </button>
                <div className="transactions-pagination-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`transactions-pagination-number ${currentPage === page ? 'active' : ''}`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  className="transactions-pagination-button"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="transactions-pagination-icon" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Transactions;
