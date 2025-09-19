import Layout from '../components/Layout';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Home,
  FileText,
  DollarSign,
  UserCheck,
  TrendingUp,
  BarChart3,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const statsCards = [
    { title: 'Total Users', value: '12,543', change: '+12%', icon: Users, href: '/users' },
    { title: 'Total Listings', value: '3,247', change: '+8%', icon: Home, href: '/listings' },
    { title: 'Active Leases', value: '2,891', change: '+15%', icon: FileText, href: '/transactions' },
    { title: 'Revenue', value: '$847,329', change: '+22%', icon: DollarSign, href: '/analytics' },
    { title: 'Pending KYC', value: '127', change: '-5%', icon: UserCheck, href: '/kyc' },
  ];

  const rentalsData = [
    { month: 'Jan', rentals: 122 },
    { month: 'Feb', rentals: 82 },
    { month: 'Mar', rentals: 144 },
    { month: 'Apr', rentals: 109 },
    { month: 'May', rentals: 121 },
    { month: 'Jun', rentals: 129 },
    { month: 'Jul', rentals: 190 },
    { month: 'Aug', rentals: 195 },
    { month: 'Sep', rentals: 161 },
    { month: 'Oct', rentals: 103 },
    { month: 'Nov', rentals: 184 },
    { month: 'Dec', rentals: 198 },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 14451 },
    { month: 'Feb', revenue: 37160 },
    { month: 'Mar', revenue: 49191 },
    { month: 'Apr', revenue: 41136 },
    { month: 'May', revenue: 39778 },
    { month: 'Jun', revenue: 29277 },
    { month: 'Jul', revenue: 32351 },
    { month: 'Aug', revenue: 31857 },
    { month: 'Sep', revenue: 35050 },
    { month: 'Oct', revenue: 33268 },
    { month: 'Nov', revenue: 44070 },
    { month: 'Dec', revenue: 14051 },
  ];

  const recentActivity = [
    { user: 'Sarah Johnson', action: 'Lease Signed', property: 'Downtown Apartment 4B', date: '2 hours ago', status: 'Completed' },
    { user: 'Mike Chen', action: 'KYC Submitted', property: 'Riverside Condo 12A', date: '4 hours ago', status: 'Pending' },
    { user: 'Emily Davis', action: 'Payment Received', property: 'Garden View Studio', date: '6 hours ago', status: 'Completed' },
    { user: 'James Wilson', action: 'Maintenance Request', property: 'Sunset Heights 3C', date: '8 hours ago', status: 'Active' },
    { user: 'Lisa Martinez', action: 'Lease Renewal', property: 'City Center Loft', date: '1 day ago', status: 'Pending' },
  ];

  return (
    <Layout title="Dashboard" subtitle="Welcome back, let's manage your rental business">
      {/* Stats Grid */}
      <div className="dashboard-stats-grid">
        {statsCards.map((stat, index) => (
          <div
            key={index}
            className="dashboard-stat-card"
            onClick={() => navigate(stat.href)}
            style={{ cursor: 'pointer' }}
          >
            <div className="dashboard-stat-card-header">
              <div className="dashboard-stat-card-header-content">
                <stat.icon className="dashboard-stat-icon" />
                <span
                  className={`dashboard-stat-change ${
                    stat.change.startsWith('+')
                      ? 'dashboard-stat-change-positive'
                      : 'dashboard-stat-change-negative'
                  }`}
                >
                  {stat.change}
                </span>
              </div>
            </div>
            <div>
              <p className="dashboard-stat-value">{stat.value}</p>
              <p className="dashboard-stat-title">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="dashboard-charts-grid">
        <div className="dashboard-chart-card">
          <h3 className="dashboard-chart-header">
            <TrendingUp className="dashboard-chart-icon" />
            Rentals Per Month
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={rentalsData}>
              <CartesianGrid stroke="#2a2a2a" />
              <XAxis dataKey="month" stroke="#7a7a7a" />
              <YAxis stroke="#7a7a7a" />
              <Tooltip />
              <Bar dataKey="rentals" fill="#ff6f03" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-chart-card">
          <h3 className="dashboard-chart-header">
            <BarChart3 className="dashboard-chart-icon" />
            Revenue Analytics
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueData}>
              <CartesianGrid stroke="#2a2a2a" />
              <XAxis dataKey="month" stroke="#7a7a7a" />
              <YAxis stroke="#7a7a7a" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#f47621"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="dashboard-activity-card">
        <h3>Recent Activity</h3>
        <div className="dashboard-activity-table-wrapper">
          <table className="dashboard-activity-table">
            <thead className="dashboard-activity-table-header">
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Property</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((activity, index) => (
                <tr key={index} className="dashboard-activity-table-row">
                  <td className="dashboard-activity-table-cell">
                    <div className="dashboard-activity-user">
                      <div className="dashboard-activity-user-avatar">
                        {activity.user
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <span className="dashboard-activity-user-name">{activity.user}</span>
                    </div>
                  </td>
                  <td className="dashboard-activity-table-cell dashboard-activity-action">
                    {activity.action}
                  </td>
                  <td className="dashboard-activity-table-cell dashboard-activity-property">
                    {activity.property}
                  </td>
                  <td className="dashboard-activity-table-cell dashboard-activity-date">
                    {activity.date}
                  </td>
                  <td className="dashboard-activity-table-cell">
                    <span
                      className={`dashboard-activity-status-badge ${
                        activity.status === 'Completed'
                          ? 'dashboard-activity-status-completed'
                          : activity.status === 'Pending'
                          ? 'dashboard-activity-status-pending'
                          : 'dashboard-activity-status-active'
                      }`}
                    >
                      {activity.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
