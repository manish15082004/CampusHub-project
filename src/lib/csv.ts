// Cells starting with = + - @ would run as formulas in Excel/Sheets; prefix them so they stay text.
function cell(c: string | number | null | undefined) {
  let s = String(c ?? "");
  if (/^[=+\-@\t\r]/.test(s) && typeof c !== "number") s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export function toCsv(rows: (string | number)[][]) {
  return rows.map((r) => r.map(cell).join(",")).join("\n");
}

export function downloadCsv(filename: string, rows: (string | number)[][]) {
  const blob = new Blob(["﻿" + toCsv(rows)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.replace(/[^\w.-]+/g, "_");
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
