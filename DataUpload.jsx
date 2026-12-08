import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { dataService } from '../../services/api';
import toast from 'react-hot-toast';
import { FiUpload, FiFile, FiCheck, FiX } from 'react-icons/fi';

const DataUpload = () => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [dataType, setDataType] = useState('sales');

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/json': ['.json']
    },
    maxSize: 10 * 1024 * 1024,
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles.map(file => ({
        file,
        name: file.name,
        size: file.size,
        status: 'pending'
      })));
    }
  });

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error('Please select files to upload');
      return;
    }

    setUploading(true);

    try {
      for (const fileData of files) {
        const formData = new FormData();
        formData.append('file', fileData.file);
        formData.append('dataType', dataType);
        
        const response = await dataService.uploadData(formData);
        
        if (response.data.success) {
          fileData.status = 'success';
          toast.success(`${fileData.name} uploaded successfully!`);
        }
      }
      
      // Clear successful uploads after 3 seconds
      setTimeout(() => {
        setFiles([]);
      }, 3000);
    } catch (error) {
      toast.error('Upload failed: ' + error.message);
      files.forEach(f => {
        if (f.status === 'pending') {
          f.status = 'error';
        }
      });
    } finally {
      setUploading(false);
    }
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Upload Data</h2>
        
        <div className="form-control">
          <label className="label">
            <span className="label-text">Data Type</span>
          </label>
          <select 
            className="select select-bordered"
            value={dataType}
            onChange={(e) => setDataType(e.target.value)}
          >
            <option value="sales">Sales Data</option>
            <option value="customer">Customer Data</option>
            <option value="inventory">Inventory Data</option>
            <option value="marketing">Marketing Data</option>
            <option value="financial">Financial Data</option>
          </select>
        </div>

        <div 
          {...getRootProps()} 
          className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center cursor-pointer hover:border-primary transition-colors"
        >
          <input {...getInputProps()} />
          <FiUpload className="text-4xl text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Drag & drop files here, or click to select</p>
          <p className="text-sm text-gray-400 mt-2">Supports: CSV, Excel, JSON (max 10MB)</p>
        </div>

        {files.length > 0 && (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Selected Files</h3>
            <div className="space-y-2">
              {files.map((file, index) => (
                <div key={index} className="flex items-center justify-between bg-base-200 p-3 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FiFile className="text-primary" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-gray-500">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {file.status === 'success' && (
                      <FiCheck className="text-success" />
                    )}
                    {file.status === 'error' && (
                      <FiX className="text-error" />
                    )}
                    {file.status === 'pending' && (
                      <button 
                        onClick={() => removeFile(index)}
                        className="btn btn-ghost btn-sm"
                        disabled={uploading}
                      >
                        <FiX />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              className="btn btn-primary mt-4 w-full"
              onClick={handleUpload}
              disabled={uploading || files.some(f => f.status === 'success')}
            >
              {uploading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                'Upload Files'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataUpload;