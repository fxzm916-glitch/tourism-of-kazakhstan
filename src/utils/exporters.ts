import {
  ANNUAL_TOURISM_SERIES,
  ECONOMICS_2025_OPERATIONAL,
  ECONOMICS_TSA_2024,
  NATIONAL_SNAPSHOTS,
} from '../data/tourismData';

export interface ExportReportRow {
  indicator: string;
  period: string;
  value: string;
  unit: string;
  source: string;
}

export function getConsolidatedReportRows(selectedYear: string): ExportReportRow[] {
  const baseRows: ExportReportRow[] = [
    {
      indicator: 'Accommodation facilities',
      period: '2025 Full Year',
      value: '4,482',
      unit: 'objects',
      source: 'Prime Minister Official Report / BNS',
    },
    {
      indicator: 'Single-time bed capacity',
      period: '2025 Full Year',
      value: '~233,000',
      unit: 'beds',
      source: 'Prime Minister Official Report (>232,000)',
    },
    {
      indicator: 'Guests served in accommodation',
      period: '2025 Full Year',
      value: '10,087,000 (10.09M)',
      unit: 'persons',
      source: 'BNS Official Statistics',
    },
    {
      indicator: 'Domestic guests in accommodation',
      period: '2025 Full Year',
      value: '8.66M',
      unit: 'persons',
      source: 'BNS / Prime Minister Official Report',
    },
    {
      indicator: 'Foreign guests in accommodation',
      period: '2025 Full Year',
      value: '~1.43M',
      unit: 'persons',
      source: 'BNS Official Statistics',
    },
    {
      indicator: 'Foreign citizen arrivals (border)',
      period: '2025 Full Year',
      value: '15.7M',
      unit: 'arrivals',
      source: 'Border & Tourism Statistics',
    },
    {
      indicator: 'Foreign visitors (tourist purpose)',
      period: '2025 Full Year',
      value: '11.1M',
      unit: 'arrivals',
      source: 'Official Tourism Statistics',
    },
    {
      indicator: 'Accommodation services revenue',
      period: '2025 Full Year',
      value: String(ECONOMICS_2025_OPERATIONAL.accommodationRevenueBlnKzt),
      unit: 'billion KZT',
      source: 'BNS / Prime Minister Official Report',
    },
    {
      indicator: 'Investments in tourism',
      period: '2025 Full Year',
      value: '1,256.9 (>1.3T headline)',
      unit: 'billion KZT',
      source: 'Prime Minister Official Report',
    },
    {
      indicator: 'Domestic tourist trips',
      period: '2025 Full Year',
      value: '~11.8M',
      unit: 'trips',
      source: 'Official Tourism Statistics',
    },
    {
      indicator: 'Accommodation facilities',
      period: '2026 H1 (Jan–Jun)',
      value: String(NATIONAL_SNAPSHOTS.h1_2026.facilities),
      unit: 'objects',
      source: 'BNS',
    },
    {
      indicator: 'Guests served in accommodation',
      period: '2026 H1 (Jan–Jun)',
      value: '4,772,100',
      unit: 'persons',
      source: 'BNS',
    },
    {
      indicator: 'Single-time bed capacity',
      period: '2026 H1 (Jan–Jun)',
      value: '243,800',
      unit: 'beds',
      source: 'BNS',
    },
    {
      indicator: 'Accommodation facilities',
      period: '2026 9M (Jan–Sep)',
      value: String(NATIONAL_SNAPSHOTS.m9_2026.facilities),
      unit: 'objects',
      source: 'BNS (Dec 15, 2026)',
    },
    {
      indicator: 'Guests served in accommodation',
      period: '2026 9M (Jan–Sep)',
      value: '8.3705M',
      unit: 'persons',
      source: 'BNS (Dec 15, 2026)',
    },
    {
      indicator: 'Single-time bed capacity',
      period: '2026 9M (Jan–Sep)',
      value: '251,900',
      unit: 'beds',
      source: 'BNS (Dec 15, 2026)',
    },
    {
      indicator: 'Internal tourism consumption (TSA)',
      period: '2024 Full Year',
      value: String(ECONOMICS_TSA_2024.internalConsumptionBlnKzt),
      unit: 'billion KZT',
      source: 'BNS Tourism Satellite Account',
    },
    {
      indicator: 'Inbound tourism expenditure (TSA)',
      period: '2024 Full Year',
      value: `${ECONOMICS_TSA_2024.inboundExpenditureBlnKzt} (50.9%)`,
      unit: 'billion KZT',
      source: 'BNS Tourism Satellite Account',
    },
    {
      indicator: 'Domestic tourism expenditure (TSA)',
      period: '2024 Full Year',
      value: `${ECONOMICS_TSA_2024.domesticExpenditureBlnKzt} (49.1%)`,
      unit: 'billion KZT',
      source: 'BNS Tourism Satellite Account',
    },
  ];

  const historicalRows: ExportReportRow[] = ANNUAL_TOURISM_SERIES.map((pt) => ({
    indicator: `Annual facilities & guests (${pt.year})`,
    period: pt.year,
    value: `${pt.facilities.toLocaleString()} objects / ${pt.guestsServed.toLocaleString()} guests`,
    unit: 'objects / persons',
    source: 'BNS Annual Series',
  }));

  const combined = [...baseRows, ...historicalRows];
  if (selectedYear === 'all') return combined;
  return combined.filter((row) => row.period.includes(selectedYear));
}

export function neutralizeSpreadsheetFormula(val: string): string {
  return /^[=+\-@\t\r]/.test(val) ? `'${val}` : val;
}

export function escapeHtmlCell(str: string): string {
  return neutralizeSpreadsheetFormula(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildCsvContent(selectedYear: string): string {
  const rows = getConsolidatedReportRows(selectedYear);
  const headers = ['Indicator', 'Period', 'Value', 'Unit', 'Source'];
  const csvLines = [
    headers.join(','),
    ...rows.map((r) =>
      [r.indicator, r.period, r.value, r.unit, r.source]
        .map((cell) => `"${neutralizeSpreadsheetFormula(cell).replace(/"/g, '""')}"`)
        .join(',')
    ),
  ];
  return '\uFEFF' + csvLines.join('\n');
}

export function exportReportCsv(selectedYear: string) {
  const safeYear = selectedYear.replace(/[^a-zA-Z0-9_-]/g, '');
  const blob = new Blob([buildCsvContent(selectedYear)], {
    type: 'text/csv;charset=utf-8;',
  });
  triggerDownload(blob, `kazakhstan-tourism-report-${safeYear || 'all'}.csv`);
}

export function buildExcelHtmlContent(selectedYear: string): string {
  const rows = getConsolidatedReportRows(selectedYear);
  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
    <head><meta charset="UTF-8" /></head>
    <body>
      <table border="1">
        <thead>
          <tr>
            <th>Indicator</th><th>Period</th><th>Value</th><th>Unit</th><th>Official Source</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) =>
                `<tr><td>${escapeHtmlCell(r.indicator)}</td><td>${escapeHtmlCell(r.period)}</td><td>${escapeHtmlCell(
                  r.value
                )}</td><td>${escapeHtmlCell(r.unit)}</td><td>${escapeHtmlCell(r.source)}</td></tr>`
            )
            .join('')}
        </tbody>
      </table>
    </body>
    </html>
  `;
}

export function exportReportExcel(selectedYear: string) {
  const safeYear = selectedYear.replace(/[^a-zA-Z0-9_-]/g, '');
  const blob = new Blob([buildExcelHtmlContent(selectedYear)], {
    type: 'application/vnd.ms-excel;charset=utf-8;',
  });
  triggerDownload(blob, `kazakhstan-tourism-report-${safeYear || 'all'}.xls`);
}
