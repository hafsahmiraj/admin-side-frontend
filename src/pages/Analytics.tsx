import { useState } from 'react';
import { 
  ChevronDown
} from 'lucide-react';
import Layout from '../components/Layout'; // Make sure the path is correct
import './Analytics.css';

const Analytics = () => {
  const [locationFilter, setLocationFilter] = useState('All');
  const [userRoleFilter, setUserRoleFilter] = useState('All');
  const [dateRangeFilter, setDateRangeFilter] = useState('Last 12 Months');

  const keyMetrics = [
    { title: 'Total Rentals', value: '1,250' },
    { title: 'Total Revenue', value: '$500,000' },
    { title: 'Average Rental Duration', value: '7 days' }
  ];

  const topRentedMachines = [
    { name: 'Excavator', count: 250, percentage: 25 },
    { name: 'Bulldozer', count: 200, percentage: 20 },
    { name: 'Crane', count: 180, percentage: 18 },
    { name: 'Loader', count: 150, percentage: 15 },
    { name: 'Forklift', count: 120, percentage: 12 }
  ];

  const mostActiveUsers = [
    { name: 'User A', percentage: 20 },
    { name: 'User B', percentage: 18 },
    { name: 'User C', percentage: 15 },
    { name: 'User D', percentage: 12 },
    { name: 'User E', percentage: 10 }
  ];

  return (
    <Layout title="Analytics & Reporting" subtitle="Gain insights into your rental business with interactive charts and filters.</">
      <div className="analytics-container">
        {/* Header */}
        <div className="analytics-header">
          <div className="analytics-header-content">
            <div className="analytics-header-left">
              <div className="analytics-title-section">
                
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="analytics-content">
          {/* Filters */}
          <div className="analytics-filters">
            <h3 className="analytics-filters-title">Filters</h3>
            
            <div className="analytics-filter-group">
              <div className="analytics-filter">
                <label className="analytics-filter-label">Location</label>
                <div className="analytics-filter-select">
                  <select 
                    value={locationFilter} 
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="analytics-select"
                  >
                    <option value="All">All Locations</option>
                    <option value="New York">New York</option>
                    <option value="Los Angeles">Los Angeles</option>
                    <option value="Chicago">Chicago</option>
                  </select>
                  <ChevronDown className="analytics-select-icon" />
                </div>
              </div>

              <div className="analytics-filter">
                <label className="analytics-filter-label">User Role</label>
                <div className="analytics-filter-select">
                  <select 
                    value={userRoleFilter} 
                    onChange={(e) => setUserRoleFilter(e.target.value)}
                    className="analytics-select"
                  >
                    <option value="All">All Roles</option>
                    <option value="Owner">Owner</option>
                    <option value="Contractor">Contractor</option>
                  </select>
                  <ChevronDown className="analytics-select-icon" />
                </div>
              </div>

              <div className="analytics-filter">
                <label className="analytics-filter-label">Date Range</label>
                <div className="analytics-filter-select">
                  <select 
                    value={dateRangeFilter} 
                    onChange={(e) => setDateRangeFilter(e.target.value)}
                    className="analytics-select"
                  >
                    <option value="Last 12 Months">Last 12 Months</option>
                    <option value="Last 6 Months">Last 6 Months</option>
                    <option value="Last 3 Months">Last 3 Months</option>
                    <option value="Last Month">Last Month</option>
                  </select>
                  <ChevronDown className="analytics-select-icon" />
                </div>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="analytics-metrics">
            <h3 className="analytics-section-title">Key Metrics</h3>
            <div className="analytics-metrics-grid">
              {keyMetrics.map((metric, index) => (
                <div key={index} className="analytics-metric-card">
                  <div className="analytics-metric-value">{metric.value}</div>
                  <div className="analytics-metric-title">{metric.title}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Charts */}
          <div className="analytics-charts">
            <h3 className="analytics-section-title">Charts</h3>

            {/* Rentals Per Month */}
            <div className="analytics-chart-section">
              <div className="analytics-chart-header">
                <h4 className="analytics-chart-title">Rentals Per Month</h4>
                <div className="analytics-chart-value">150</div>
                <div className="analytics-chart-change">Last 12 Months +10%</div>
              </div>
              <div className="analytics-chart-container">
                <svg className="analytics-chart" viewBox="0 0 600 200">
                  <path
                    d="M50,150 Q100,120 150,130 T250,110 T350,140 T450,100 T550,120"
                    fill="none"
                    stroke="#8B5CF6"
                    strokeWidth="3"
                  />
                  <circle cx="50" cy="150" r="4" fill="#8B5CF6" />
                  <circle cx="150" cy="130" r="4" fill="#8B5CF6" />
                  <circle cx="250" cy="110" r="4" fill="#8B5CF6" />
                  <circle cx="350" cy="140" r="4" fill="#8B5CF6" />
                  <circle cx="450" cy="100" r="4" fill="#8B5CF6" />
                  <circle cx="550" cy="120" r="4" fill="#8B5CF6" />
                </svg>
                <div className="analytics-chart-labels">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                </div>
              </div>
            </div>

            {/* Revenue Trends */}
            <div className="analytics-chart-section">
              <div className="analytics-chart-header">
                <h4 className="analytics-chart-title">Revenue Trends</h4>
                <div className="analytics-chart-value">$40,000</div>
                <div className="analytics-chart-change">Last 12 Months +15%</div>
              </div>
              <div className="analytics-chart-container">
                <svg className="analytics-chart" viewBox="0 0 600 200">
                  <path
                    d="M50,160 Q100,140 150,120 T250,100 T350,130 T450,90 T550,110"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3"
                  />
                  <circle cx="50" cy="160" r="4" fill="#10B981" />
                  <circle cx="150" cy="120" r="4" fill="#10B981" />
                  <circle cx="250" cy="100" r="4" fill="#10B981" />
                  <circle cx="350" cy="130" r="4" fill="#10B981" />
                  <circle cx="450" cy="90" r="4" fill="#10B981" />
                  <circle cx="550" cy="110" r="4" fill="#10B981" />
                </svg>
                <div className="analytics-chart-labels">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                </div>
              </div>
            </div>

            {/* Top Rented Machines */}
            <div className="analytics-chart-section">
              <div className="analytics-chart-header">
                <h4 className="analytics-chart-title">Top Rented Machines</h4>
                <div className="analytics-chart-value">250</div>
                <div className="analytics-chart-change">Last 12 Months +5%</div>
              </div>
              <div className="analytics-bar-chart">
                {topRentedMachines.map((machine, index) => (
                  <div key={index} className="analytics-bar-item">
                    <div className="analytics-bar-label">{machine.name}</div>
                    <div className="analytics-bar-container">
                      <div 
                        className="analytics-bar" 
                        style={{ width: `${machine.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Most Active Users */}
            <div className="analytics-chart-section">
              <div className="analytics-chart-header">
                <h4 className="analytics-chart-title">Most Active Users</h4>
                <div className="analytics-chart-value">100</div>
                <div className="analytics-chart-change">Last 12 Months +8%</div>
              </div>
              <div className="analytics-users-chart">
                {mostActiveUsers.map((user, index) => (
                  <div key={index} className="analytics-user-item">
                    <div className="analytics-user-label">{user.name}</div>
                    <div className="analytics-user-bar-container">
                      <div 
                        className="analytics-user-bar" 
                        style={{ width: `${user.percentage * 5}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Analytics;
