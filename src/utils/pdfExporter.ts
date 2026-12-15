import { jsPDF } from 'jspdf';
import {
  ACCOMMODATION_TYPES_9M,
  RESORT_CLUSTERS_Q1_2026,
  STAR_CLASSIFICATION_DATA,
} from '../data/tourismData';
import { getConsolidatedReportRows } from './exporters';

export function exportReportPdf(selectedYear: string) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const rows = getConsolidatedReportRows(selectedYear);

  doc.setFillColor(36, 26, 46); // Midnight Plum #241A2E
  doc.rect(0, 0, 210, 32, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text('TOURISM OF KAZAKHSTAN', 14, 15);
  doc.setFontSize(10);
  doc.text(
    `National Statistical Report (${selectedYear === 'all' ? '2020-2026' : selectedYear})`,
    14,
    23
  );

  doc.setTextColor(37, 37, 43);
  doc.setFontSize(9);
  let y = 42;

  doc.setFont('helvetica', 'bold');
  doc.text('Indicator', 14, y);
  doc.text('Period', 92, y);
  doc.text('Value', 132, y);
  doc.text('Unit', 174, y);
  y += 3;
  doc.setDrawColor(103, 47, 70);
  doc.line(14, y, 196, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  rows.forEach((row) => {
    if (y > 272) {
      doc.addPage();
      y = 20;
    }
    doc.text(row.indicator.slice(0, 44), 14, y);
    doc.text(row.period.slice(0, 22), 92, y);
    doc.text(row.value.slice(0, 24), 132, y);
    doc.text(row.unit.slice(0, 14), 174, y);
    y += 6.5;
  });

  if (y > 230) {
    doc.addPage();
    y = 20;
  } else {
    y += 6;
  }

  doc.setFont('helvetica', 'bold');
  doc.text('Q1 2026 Top Resort Clusters (Thousand Visitors):', 14, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  RESORT_CLUSTERS_Q1_2026.forEach((c) => {
    if (y > 272) {
      doc.addPage();
      y = 20;
    }
    doc.text(`- ${c.nameEn}: ${c.visitorsThousands}k (${c.regionEn})`, 16, y);
    y += 5.5;
  });

  y += 4;
  if (y > 260) {
    doc.addPage();
    y = 20;
  }
  doc.setFont('helvetica', 'bold');
  doc.text('Accommodation Structure (2025 9M, Halyk Finance / BNS):', 14, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  ACCOMMODATION_TYPES_9M.forEach((t) => {
    if (y > 272) {
      doc.addPage();
      y = 20;
    }
    doc.text(`- ${t.nameEn}: ${t.m9_2025} objects`, 16, y);
    y += 5.5;
  });

  y += 4;
  if (y > 260) {
    doc.addPage();
    y = 20;
  }
  doc.setFont('helvetica', 'bold');
  doc.text('Official Starred Hotels (9M 2025 vs Apr 2026):', 14, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  STAR_CLASSIFICATION_DATA.forEach((s) => {
    if (y > 272) {
      doc.addPage();
      y = 20;
    }
    doc.text(
      `- ${s.labelEn}: ${s.m9_2025} (9M 2025) | ${s.apr_2026 ?? 'N/A'} (Apr 2026)`,
      16,
      y
    );
    y += 5.5;
  });

  doc.save(`kazakhstan-tourism-report-${selectedYear}.pdf`);
}
