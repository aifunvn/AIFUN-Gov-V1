import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function exportToPdf(title: string, head: string[], rows: (string | number)[][], fileName: string) {
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text(title, 14, 15);
  autoTable(doc, {
    startY: 22,
    head: [head],
    body: rows,
    styles: { font: 'helvetica', fontSize: 10 },
    headStyles: { fillColor: [22, 163, 74] },
  });
  doc.save(`${fileName}.pdf`);
}
