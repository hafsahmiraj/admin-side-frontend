import Layout from '../components/Layout';
import { useState } from 'react';
import { 
  Star,
  Search, 
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Trash2
} from 'lucide-react';
import './Reviews.css';

const Reviews = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [ratingFilter, setRatingFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 10;

  const reviewsData = [
    { id: '#12345', contractor: 'Alex Bennett', machineName: 'Excavator Model X', rating: 4, comment: 'Great machine, very reliable and efficient. Made the job much easier.', date: '2024-07-26' },
    { id: '#12346', contractor: 'Jordan Carter', machineName: 'Bulldozer Model Y', rating: 5, comment: 'Excellent service and top-notch equipment. Highly recommend!', date: '2024-07-25' },
    { id: '#12347', contractor: 'Taylor Davis', machineName: 'Crane Model Z', rating: 3, comment: 'The crane was okay, but had some minor issues. Could use some maintenance.', date: '2024-07-24' },
    { id: '#12348', contractor: 'Casey Evans', machineName: 'Loader Model A', rating: 5, comment: 'Fantastic loader! Powerful and easy to operate. Will rent again.', date: '2024-07-23' },
    { id: '#12349', contractor: 'Riley Foster', machineName: 'Grader Model B', rating: 2, comment: 'The grader was in poor condition and had several problems. Very disappointed.', date: '2024-07-22' },
    { id: '#12350', contractor: 'Morgan Green', machineName: 'Paver Model C', rating: 4, comment: 'Good paver, but the delivery was delayed by a day. Otherwise, satisfied.', date: '2024-07-21' },
    { id: '#12351', contractor: 'Jamie Hayes', machineName: 'Roller Model D', rating: 5, comment: 'Perfect roller for our project. Smooth operation and great results.', date: '2024-07-20' },
    { id: '#12352', contractor: 'Drew Ingram', machineName: 'Trencher Model E', rating: 1, comment: 'The trencher broke down after only a few hours of use. Terrible experience.', date: '2024-07-19' },
    { id: '#12353', contractor: 'Avery Jones', machineName: 'Backhoe Model F', rating: 4, comment: 'Solid backhoe, performed well. Minor issue with the hydraulics, but nothing major.', date: '2024-07-18' },
    { id: '#12354', contractor: 'Quinn Kelly', machineName: 'Compactor Model G', rating: 3, comment: 'The compactor was average. Did the job, but not as efficient as expected.', date: '2024-07-17' },
  ];

  const filteredReviews = reviewsData.filter(review => {
    const matchesRating = ratingFilter === 'All' || review.rating.toString() === ratingFilter;
    const matchesSearch = review.contractor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.machineName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRating && matchesSearch;
  });

  const totalPages = Math.ceil(filteredReviews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedReviews = filteredReviews.slice(startIndex, startIndex + itemsPerPage);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`reviews-star ${i < rating ? 'reviews-star-filled' : 'reviews-star-empty'}`}
      />
    ));
  };

  return (
    <Layout title="Reviews & Ratings" subtitle="Manage and moderate user reviews and ratings for equipment rentals.">
      <div className="reviews-container">
        {/* Header */}
        <div className="reviews-header">
          <div className="reviews-header-content">
            <div className="reviews-header-left">
             
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="reviews-content">
          {/* Search and Filter */}
          <div className="reviews-search-container">
            <div className="reviews-search-wrapper">
              <Search className="reviews-search-icon" />
              <input
                type="text"
                placeholder="Search reviews by contractor, equipment, or review ID"
                className="reviews-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="reviews-filter-group">
              <button className={`reviews-filter-button ${ratingFilter === 'All' ? 'active' : ''}`}
                      onClick={() => setRatingFilter('All')}>
                Rating
                <ChevronDown className="reviews-filter-icon" />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="reviews-table-container">
            <div className="reviews-table-wrapper">
              <table className="reviews-table">
                <thead className="reviews-table-header">
                  <tr>
                    <th className="reviews-table-header-cell">Review ID</th>
                    <th className="reviews-table-header-cell">Contractor</th>
                    <th className="reviews-table-header-cell">Machine Name</th>
                    <th className="reviews-table-header-cell">Rating</th>
                    <th className="reviews-table-header-cell">Comment</th>
                    <th className="reviews-table-header-cell">Date</th>
                    <th className="reviews-table-header-cell">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedReviews.map((review, index) => (
                    <tr key={index} className="reviews-table-row">
                      <td className="reviews-table-cell reviews-id">{review.id}</td>
                      <td className="reviews-table-cell reviews-contractor">{review.contractor}</td>
                      <td className="reviews-table-cell reviews-machine">{review.machineName}</td>
                      <td className="reviews-table-cell">
                        <div className="reviews-rating">
                          {renderStars(review.rating)}
                          <span className="reviews-rating-text">{review.rating} stars</span>
                        </div>
                      </td>
                      <td className="reviews-table-cell reviews-comment">
                        <div className="reviews-comment-text">{review.comment}</div>
                      </td>
                      <td className="reviews-table-cell reviews-date">{review.date}</td>
                      <td className="reviews-table-cell">
                        <button className="reviews-delete-button">
                          <Trash2 className="reviews-delete-icon" />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="reviews-pagination">
            <div className="reviews-pagination-info">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredReviews.length)} of {filteredReviews.length} results
            </div>
            <div className="reviews-pagination-controls">
              <button
                className="reviews-pagination-button"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="reviews-pagination-icon" />
                Previous
              </button>
              <div className="reviews-pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`reviews-pagination-number ${currentPage === page ? 'active' : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                className="reviews-pagination-button"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="reviews-pagination-icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reviews;
