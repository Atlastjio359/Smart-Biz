const BusinessData = require('../models/BusinessData');
const Prediction = require('../models/Prediction');
const ExcelJS = require('exceljs');
const PDFDocument = require('pdfkit');
const fs = require('fs');

exports.generateReport = async (req, res) => {
  try {
    const { format = 'pdf', dataId, startDate, endDate } = req.body;
    
    const query = { userId: req.user._id };
    if (dataId) query._id = dataId;
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const data = await BusinessData.find(query).sort({ createdAt: -1 });
    
    if (format === 'excel') {
      return await generateExcelReport(res, data);
    } else {
      return await generatePDFReport(res, data);
    }
  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating report: ' + error.message
    });
  }
};

const generateExcelReport = async (res, data) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('PRISMORA Report');
  
  // Headers
  worksheet.columns = [
    { header: 'Date', key: 'date', width: 15 },
    { header: 'Amount', key: 'amount', width: 15 },
    { header: 'Product', key: 'product', width: 20 },
    { header: 'Category', key: 'category', width: 15 },
    { header: 'Quantity', key: 'quantity', width: 12 }
  ];
  
  // Add rows
  data.forEach(item => {
    item.records.forEach(record => {
      worksheet.addRow({
        date: record.date ? new Date(record.date).toLocaleDateString() : '',
        amount: record.amount || 0,
        product: record.product || '',
        category: record.category || '',
        quantity: record.quantity || 0
      });
    });
  });
  
  // Style
  worksheet.getRow(1).font = { bold: true };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF4F46E5' }
  };
  
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename=prismora-report.xlsx');
  
  await workbook.xlsx.write(res);
  res.end();
};

const generatePDFReport = async (res, data) => {
  const doc = new PDFDocument({ margin: 50 });
  
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=prismora-report.pdf');
  
  doc.pipe(res);
  
  // Header
  doc.fontSize(24).text('PRISMORA Report', { align: 'center' });
  doc.moveDown();
  
  doc.fontSize(12).text(`Generated: ${new Date().toLocaleString()}`, { align: 'center' });
  doc.moveDown();
  
  // Summary
  const totalRecords = data.reduce((acc, item) => acc + item.records.length, 0);
  const totalSales = data.reduce((acc, item) => {
    return acc + item.records.reduce((sum, r) => sum + (r.amount || 0), 0);
  }, 0);
  
  doc.fontSize(14).text('Summary', { underline: true });
  doc.moveDown();
  doc.fontSize(12).text(`Total Records: ${totalRecords}`);
  doc.text(`Total Sales: ₹${totalSales.toFixed(2)}`);
  doc.text(`Data Sources: ${data.length}`);
  doc.moveDown();
  
  // Data Table
  doc.fontSize(14).text('Data Details', { underline: true });
  doc.moveDown();
  
  doc.fontSize(10);
  let yPosition = doc.y;
  
  data.forEach((item, index) => {
    if (index > 0) doc.moveDown();
    doc.text(`File: ${item.fileName || 'N/A'}`, { continued: true });
    doc.text(` | Type: ${item.dataType}`, { continued: true });
    doc.text(` | Records: ${item.records.length}`);
    
    // Add a few sample records
    const samples = item.records.slice(0, 5);
    samples.forEach(record => {
      doc.text(`  - ${record.date ? new Date(record.date).toLocaleDateString() : 'N/A'}: ₹${record.amount || 0} (${record.product || 'N/A'})`);
    });
    if (item.records.length > 5) {
      doc.text(`  ... and ${item.records.length - 5} more records`);
    }
  });
  
  doc.end();
};