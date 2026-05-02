import type { SupplierImportRawRow } from "./column-mapping";

export interface SupplierCsvParseResult {
  headers: readonly string[];
  rows: readonly SupplierImportRawRow[];
}

function isEmptyRow(row: readonly string[]) {
  return row.every((cell) => cell.trim() === "");
}

function parseCsvCells(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;
  let afterQuote = false;

  for (let index = 0; index < csvText.length; index += 1) {
    const char = csvText[index];
    const nextChar = csvText[index + 1];

    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          cell += '"';
          index += 1;
        } else {
          inQuotes = false;
          afterQuote = true;
        }
        continue;
      }

      cell += char;
      continue;
    }

    if (afterQuote) {
      if (char === ",") {
        row.push(cell);
        cell = "";
        afterQuote = false;
        continue;
      }

      if (char === "\n" || char === "\r") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
        afterQuote = false;

        if (char === "\r" && nextChar === "\n") {
          index += 1;
        }
        continue;
      }

      if (char === " " || char === "\t") {
        continue;
      }

      throw new Error("CSV quoted value has unexpected text after closing quote.");
    }

    if (char === '"') {
      if (cell.trim() !== "") {
        throw new Error("CSV quote must start at the beginning of a value.");
      }

      cell = "";
      inQuotes = true;
      continue;
    }

    if (char === ",") {
      row.push(cell);
      cell = "";
      continue;
    }

    if (char === "\n" || char === "\r") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";

      if (char === "\r" && nextChar === "\n") {
        index += 1;
      }
      continue;
    }

    cell += char;
  }

  if (inQuotes) {
    throw new Error("CSV quoted value is not closed.");
  }

  if (afterQuote || cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows;
}

export function parseSupplierCsvRows(csvText: string): SupplierCsvParseResult {
  const parsedRows = parseCsvCells(csvText).filter((row) => !isEmptyRow(row));
  if (parsedRows.length === 0) {
    throw new Error("CSV must include a header row.");
  }

  const headers = parsedRows[0].map((header) => header.trim());
  if (headers.length === 0 || headers.every((header) => header === "")) {
    throw new Error("CSV header row is empty.");
  }

  const duplicateHeaders = headers.filter(
    (header, index) => header && headers.indexOf(header) !== index,
  );
  if (duplicateHeaders.length > 0) {
    throw new Error(`CSV has duplicate header: ${duplicateHeaders[0]}.`);
  }

  const rows = parsedRows.slice(1).map((cells, rowIndex) => {
    if (cells.length > headers.length) {
      throw new Error(
        `CSV row ${rowIndex + 2} has more values than the header row.`,
      );
    }

    return headers.reduce<SupplierImportRawRow>((record, header, index) => {
      if (header) {
        record[header] = cells[index]?.trim() ?? "";
      }
      return record;
    }, {});
  });

  return { headers, rows };
}
