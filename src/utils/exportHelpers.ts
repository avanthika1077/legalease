import type { ContractDocument, ObligationItem } from '../types/contract';

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function toIcsDate(isoDate: string): string {
  return isoDate.replace(/-/g, '');
}

function nextDayIcs(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + 1));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}${mm}${dd}`;
}

export function downloadIcsForObligations(
  contractTitle: string,
  items: ObligationItem[],
  filename: string
): void {
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ClauseLens//Legal Obligation Tracker//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  items.forEach((item) => {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${item.id}@clauselens.local`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${toIcsDate(item.isoDate)}`,
      `DTEND;VALUE=DATE:${nextDayIcs(item.isoDate)}`,
      `SUMMARY:${escapeIcsText(`[ClauseLens] ${item.title}`)}`,
      `DESCRIPTION:${escapeIcsText(`${item.description} (Source: Section ${item.sectionNumber} — ${contractTitle})`)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'TRIGGER:-P7D',
      `DESCRIPTION:${escapeIcsText(`Upcoming deadline in 7 days: ${item.title}`)}`,
      'END:VALARM',
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  triggerDownload(lines.join('\r\n'), filename, 'text/calendar;charset=utf-8');
}

export function triggerDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function buildAllRedlinesEmail(
  contract: ContractDocument,
  acceptedClauseIds: string[]
): string {
  const targetClauses = contract.clauses.filter(
    (c) => c.redline && (acceptedClauseIds.length === 0 || acceptedClauseIds.includes(c.id))
  );

  const sections = targetClauses.map((clause, idx) => {
    return [
      `${idx + 1}. Section ${clause.sectionNumber} — ${clause.title}`,
      `Why it matters: ${clause.redline!.rationale}`,
      `Proposed replacement:`,
      `"${clause.redline!.proposedText}"`,
    ].join('\n');
  });

  const missing = contract.missingClauses.map(
    (m, idx) => `${idx + 1}. ${m.title}: ${m.emailLine}`
  );

  return [
    `Subject: Proposed Redlines — ${contract.title}`,
    '',
    `Hello ${contract.parties.counterparty} team,`,
    '',
    `Thank you for sending over ${contract.fileName}. We have completed our review and attached a concise list of proposed revisions to align both sides with standard commercial risk allocation:`,
    '',
    ...sections.map((s) => s + '\n'),
    ...(missing.length > 0
      ? ['Additional standard items to include:', ...missing, '']
      : []),
    `Please let us know if your team would like to schedule a quick 20-minute call to finalize wording.`,
    '',
    `Best regards,`,
    contract.parties.you,
  ].join('\n');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadCitationReportHtml(
  contract: ContractDocument,
  grade: string,
  acceptedClauseIds: string[]
): void {
  const highCount = contract.clauses.filter((c) => c.risk === 'high').length;
  const cautionCount = contract.clauses.filter((c) => c.risk === 'caution').length;
  const safeCount = contract.clauses.filter((c) => c.risk === 'safe').length;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>ClauseLens Report — ${escapeHtml(contract.title)}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0F172A; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { font-size: 26px; margin-bottom: 4px; }
  .meta { color: #475569; font-size: 13px; margin-bottom: 28px; }
  .summary-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; border-top: 2px solid #0F172A; border-bottom: 1px solid #E2E8F0; padding: 18px 0; margin-bottom: 28px; }
  .kpi-val { font-size: 24px; font-weight: 700; }
  .kpi-lbl { font-size: 12px; color: #64748B; }
  .clause { border: 1px solid #E2E8F0; border-radius: 8px; padding: 16px; margin-bottom: 14px; page-break-inside: avoid; }
  .risk-high { color: #DC2626; font-weight: 600; font-size: 12px; }
  .risk-caution { color: #B45309; font-weight: 600; font-size: 12px; }
  .risk-safe { color: #059669; font-weight: 600; font-size: 12px; }
  blockquote { font-family: Georgia, serif; background: #F8FAFC; padding: 10px 14px; border-radius: 6px; margin: 10px 0; font-size: 13px; color: #334155; }
  .redline { background: #ECFDF5; border: 1px solid #A7F3D0; padding: 10px 14px; border-radius: 6px; font-size: 13px; margin-top: 8px; }
  footer { margin-top: 36px; border-top: 1px solid #E2E8F0; padding-top: 14px; font-size: 12px; color: #64748B; }
</style>
</head>
<body>
  <h1>ClauseLens — Executive Contract Risk Report</h1>
  <div class="meta">${escapeHtml(contract.title)} &middot; ${escapeHtml(contract.fileName)} &middot; Generated ${new Date().toLocaleDateString()}</div>
  <div class="summary-grid">
    <div><div class="kpi-val">${escapeHtml(grade)}</div><div class="kpi-lbl">Readiness Grade</div></div>
    <div><div class="kpi-val">${highCount}</div><div class="kpi-lbl">High-Risk Clauses</div></div>
    <div><div class="kpi-val">${cautionCount}</div><div class="kpi-lbl">Caution Clauses</div></div>
    <div><div class="kpi-val">${acceptedClauseIds.length}</div><div class="kpi-lbl">Redlines Drafted</div></div>
  </div>
  <h2>Clause-by-Clause Findings (${safeCount} Safe, ${cautionCount} Caution, ${highCount} High Risk)</h2>
  ${contract.clauses
    .map(
      (c) => `
    <div class="clause">
      <div class="risk-${c.risk}">${c.risk.toUpperCase()} &middot; Section ${escapeHtml(c.sectionNumber)} &middot; Page ${c.page} &middot; ${c.confidencePercent}% confidence</div>
      <h3 style="margin:4px 0 6px;">${escapeHtml(c.title)}</h3>
      <p style="margin:0 0 8px;font-size:14px;">${escapeHtml(c.summaries.business)}</p>
      <blockquote>&ldquo;${escapeHtml(c.sourceQuote)}&rdquo;</blockquote>
      ${
        c.redline
          ? `<div class="redline"><strong>${acceptedClauseIds.includes(c.id) ? 'Accepted' : 'Suggested'} Counter-Proposal:</strong> ${escapeHtml(c.redline.proposedText)}</div>`
          : ''
      }
    </div>`
    )
    .join('')}
  <footer>ClauseLens provides AI-assisted analysis, not formal legal advice. Please consult qualified legal counsel before executing agreements.</footer>
</body>
</html>`;

  triggerDownload(
    html,
    `ClauseLens_Report_${contract.id}.html`,
    'text/html;charset=utf-8'
  );
}
