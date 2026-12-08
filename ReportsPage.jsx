import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiDownload, FiPrinter, FiMail } from 'react-icons/fi';

const ReportsPage = () => {
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });
  const [format, setFormat] = useState('pdf');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Report generated successfully!');
    } catch (error) {
      toast.error('Failed to generate report');
    } finally {
      setGenerating(false);
    }
  };

  const sampleReports = [
    { name: 'March 2026 - Sales Report', date: '2026-03-07', size: '2.3 MB', format: 'PDF' },
    { name: 'March 2026 - Inventory Report', date: '2026-03-07', size: '1.8 MB', format: 'Excel' },
    { name: 'March 2026 - AI Insights', date: '2026-03-06', size: '4.1 MB', format: 'PDF' },
    { name: 'February 2026 - Financial Summary', date: '2026-02-28', size: '3.2 MB', format: 'PDF' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Reports</h1>
          <p className="text-gray-600 mt-1">
            Generate and download business reports
          </p>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Generate Report</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Start Date</span>
              </label>
              <input
                type="date"
                className="input input-bordered"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">End Date</span>
              </label>
              <input
                type="date"
                className="input input-bordered"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Format</span>
              </label>
              <select 
                className="select select-bordered"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
              >
                <option value="pdf">PDF</option>
                <option value="excel">Excel</option>
                <option value="csv">CSV</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button 
              className="btn btn-primary"
              onClick={handleGenerate}
              disabled={generating}
            >
              {generating ? (
                <span className="loading loading-spinner"></span>
              ) : (
                <>
                  <FiDownload /> Generate Report
                </>
              )}
            </button>
            <button className="btn btn-ghost">
              <FiPrinter /> Print
            </button>
            <button className="btn btn-ghost">
              <FiMail /> Email
            </button>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Recent Reports</h2>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Report Name</th>
                  <th>Date</th>
                  <th>Size</th>
                  <th>Format</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sampleReports.map((report, index) => (
                  <tr key={index}>
                    <td className="font-medium">{report.name}</td>
                    <td>{report.date}</td>
                    <td>{report.size}</td>
                    <td>
                      <span className="badge badge-primary badge-sm">
                        {report.format}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-ghost btn-sm">
                        <FiDownload />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;