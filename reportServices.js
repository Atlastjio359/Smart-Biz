const ExcelJS = require('exceljs');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

class ReportService {
  async generateExcelReport(data, options = {}) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('PRISMORA Report');
    
    // Headers
    const headers = options.headers || [
      'Date', 'Amount', 'Product', 'Category', 'Quantity'
    ];
    
    worksheet.columns = headers.map(h => ({
      header: h,
      key: h.toLowerCase().replace(/\s/g, '_'),
      width: 20
    }));
    
    // Add data
    data.forEach(item => {
      item.records.forEach(record => {
        const row = {};
        headers.forEach(h => {
          const key = h.toLowerCase().replace(/\s/g, '_');
          row[key] = this.getFieldValue(record, key);
        });
        worksheet.addRow(row);
      });
    });
    
    // Apply styling
    worksheet.getRow(1).font = { bold: true, size: 12 };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF4F46E5' }
    };
    worksheet.getRow(1).font.color = { argb: 'FFFFFFFF' };
    
    const filename = `report-${Date.now()}.xlsx`;
    const filepath = path.join(__dirname, '../../uploads/reports', filename);
    
    await workbook.xlsx.writeFile(filepath);
    return filepath;
  }

  async generatePDFReport(data, options = {}) {
    const doc = new PDFDocument({
      margin: 50,
      size: 'A4'
    });
    
    const filename = `report-${Date.now()}.pdf`;
    const filepath = path.join(__dirname, '../../uploads/reports', filename);
    
    const stream = fs.createWriteStream(filepath);
    doc.pipe(stream);
    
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
    
    doc.fontSize(16).text('Executive Summary', { underline: true });
    doc.moveDown();
    doc.fontSize(12);
    doc.text(`Total Records: ${totalRecords}`);
    doc.text(`Total Sales: ₹${totalSales.toFixed(2)}`);
    doc.text(`Data Sources: ${data.length}`);
    doc.text(`Report Period: ${data.length > 0 ? 
      new Date(data[0].createdAt).toLocaleDateString() : 'N/A'} to ${data.length > 0 ? 
      new Date(data[data.length-1].createdAt).toLocaleDateString() : 'N/A'}`);
    doc.moveDown();
    
    // Data details
    doc.fontSize(16).text('Data Details', { underline: true });
    doc.moveDown();
    
    data.forEach((item, index) => {
      if (index > 0) doc.moveDown();
      doc.fontSize(12);
      doc.text(`File: ${item.fileName || 'N/A'}`, { 
        continued: true 
      });
      doc.text(` | Type: ${item.dataType}`, { 
        continued: true 
      });
      doc.text(` | Records: ${item.records.length}`);
      
      // Add sample records
      const samples = item.records.slice(0, 3);
      samples.forEach(record => {
        doc.fontSize(10);
        doc.text(`  - ${record.date ? new Date(record.date).toLocaleDateString() : 'N/A'}: ₹${record.amount || 0} (${record.product || 'N/A'})`);
      });
      if (item.records.length > 3) {
        doc.text(`  ... and ${item.records.length - 3} more records`);
      }
    });
    
    doc.end();
    
    return new Promise((resolve) => {
      stream.on('finish', () => resolve(filepath));
    });
  }

  getFieldValue(record, key) {
    const mappings = {
      'date': record.date ? new Date(record.date).toLocaleDateString() : '',
      'amount': record.amount || 0,
      'product': record.product || '',
      'category': record.category || '',
      'quantity': record.quantity || 0
    };
    return mappings[key] || '';
  }
}

module.exports = new ReportService();