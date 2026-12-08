import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { predictionService } from '../../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const PredictionChart = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await predictionService.getLatestInsights();
      const predictions = response.data.data?.predictions;
      
      if (predictions && predictions.predictions) {
        const predData = predictions.predictions;
        const chartData = {
          labels: predData.map(p => new Date(p.date).toLocaleDateString()),
          datasets: [
            {
              label: 'Predicted',
              data: predData.map(p => p.predictedValue),
              borderColor: '#8B5CF6',
              backgroundColor: 'rgba(139, 92, 246, 0.1)',
              fill: true,
              tension: 0.4,
            },
            {
              label: 'Upper Bound',
              data: predData.map(p => p.upperBound),
              borderColor: 'rgba(139, 92, 246, 0.3)',
              borderDash: [5, 5],
              fill: false,
              pointRadius: 0,
            },
            {
              label: 'Lower Bound',
              data: predData.map(p => p.lowerBound),
              borderColor: 'rgba(139, 92, 246, 0.3)',
              borderDash: [5, 5],
              fill: false,
              pointRadius: 0,
            }
          ]
        };
        setData(chartData);
      }
    } catch (error) {
      console.error('Failed to load predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-48"><div className="loading loading-spinner"></div></div>;
  }

  if (!data) {
    return <div className="text-center py-8 text-gray-500">No predictions available</div>;
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
    interaction: {
      mode: 'nearest',
      intersect: false,
    },
  };

  return (
    <div className="h-64">
      <Line data={data} options={options} />
    </div>
  );
};

export default PredictionChart;