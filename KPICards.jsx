import React from 'react';
import { FaChartLine, FaDollarSign, FaShoppingCart, FaExclamationTriangle } from 'react-icons/fa';

const KPICards = ({ revenue, predictions, alerts }) => {
  const cards = [
    {
      title: 'Total Revenue',
      value: `₹${(revenue?.totalRevenue || 0).toLocaleString()}`,
      icon: <FaDollarSign className="text-2xl text-primary" />,
      change: '+12.5%',
      changeType: 'increase',
    },
    {
      title: 'Total Orders',
      value: (revenue?.totalOrders || 0).toLocaleString(),
      icon: <FaShoppingCart className="text-2xl text-secondary" />,
      change: '+8.2%',
      changeType: 'increase',
    },
    {
      title: 'Predictions',
      value: (predictions?.total || 0).toLocaleString(),
      icon: <FaChartLine className="text-2xl text-accent" />,
      subtitle: `Avg R²: ${(predictions?.avgR2 || 0).toFixed(2)}`,
    },
    {
      title: 'Alerts',
      value: (alerts || 0).toLocaleString(),
      icon: <FaExclamationTriangle className="text-2xl text-error" />,
      subtitle: 'Pending review',
      color: alerts > 0 ? 'text-error' : 'text-success',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div key={index} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
          <div className="card-body p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.title}</p>
                <p className="text-2xl font-bold mt-1">{card.value}</p>
                {card.subtitle && (
                  <p className="text-xs text-gray-400 mt-1">{card.subtitle}</p>
                )}
                {card.change && (
                  <span className={`text-xs ${
                    card.changeType === 'increase' ? 'text-success' : 'text-error'
                  }`}>
                    {card.change}
                  </span>
                )}
              </div>
              <div className="p-3 rounded-full bg-base-200">
                {card.icon}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;