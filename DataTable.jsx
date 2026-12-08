import React, { useState, useEffect } from 'react';
import { dataService } from '../../services/api';
import toast from 'react-hot-toast';
import { FiEye, FiTrash2, FiDownload } from 'react-icons/fi';

const DataTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('');

  useEffect(() => {
    fetchData();
  }, [selectedType]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const params = selectedType ? { dataType: selectedType } : {};
      const response = await dataService.getData(params);
      setData(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, fileName) => {
    if (!window.confirm(`Are you sure you want to delete "${fileName}"?`)) return;
    
    try {
      await dataService.deleteData(id);
      toast.success(`${fileName} deleted successfully`);
      fetchData();
    } catch (error) {
      toast.error('Failed to delete data');
    }
  };

  const getStatusBadge = (processed) => {
    return processed ? (
      <span className="badge badge-success">Processed</span>
    ) : (
      <span className="badge badge-warning">Pending</span>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <div className="flex justify-between items-center">
          <h2 className="card-title">Data Records</h2>
          <div className="flex gap-2">
            <select 
              className="select select-bordered select-sm"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="">All Types</option>
              <option value="sales">Sales</option>
              <option value="customer">Customer</option>
              <option value="inventory">Inventory</option>
              <option value="marketing">Marketing</option>
              <option value="financial">Financial</option>
            </select>
            <button className="btn btn-ghost btn-sm" onClick={fetchData}>
              <FiDownload />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Type</th>
                <th>Source</th>
                <th>Records</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-gray-500 py-8">
                    No data uploaded yet
                  </td>
                </tr>
              ) : (
                data.map((item) => (
                  <tr key={item._id}>
                    <td className="font-medium">{item.fileName || 'Unknown'}</td>
                    <td>
                      <span className="badge badge-primary badge-sm">
                        {item.dataType}
                      </span>
                    </td>
                    <td>{item.source}</td>
                    <td>{item.metadata?.totalRecords || 0}</td>
                    <td>{getStatusBadge(item.processed)}</td>
                    <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-ghost btn-xs">
                          <FiEye />
                        </button>
                        <button 
                          className="btn btn-ghost btn-xs text-error"
                          onClick={() => handleDelete(item._id, item.fileName)}
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataTable;