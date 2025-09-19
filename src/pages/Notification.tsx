import React from 'react';
import Layout from '../components/Layout';
import './Notification.css';

const Notifications = () => {
  const notifications = [
    { message: 'New user signed up', time: '5 mins ago' },
    { message: 'Payment received from Emily Davis', time: '1 hour ago' },
    { message: 'KYC verification completed for John Doe', time: '3 hours ago' },
    { message: 'New listing added by Sarah', time: 'Yesterday' },
  ];

  return (
    <Layout title="Notifications" subtitle="Stay up to date with platform alerts and activity">
      <div className="notifications-container">
        <div className="notifications-card">
          {notifications.map((note, index) => (
            <div key={index} className="notification-item">
              <strong className="notification-message">{note.message}</strong>
              <p className="notification-time">{note.time}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Notifications;
