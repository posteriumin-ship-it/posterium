import type { SupplierImportRawRow } from "./column-mapping";

export const SUPPLIER_CSV_DELIMITERS = {
  comma: ",",
  semicolon: ";",
  tab: "\t",
} as const;

export type SupplierCsvDelimiter = keyof typeof SUPPLIER_CSV_DELIMITERS;

export type SupplierCsvDelimiterOption = SupplierCsvDelimiter | "auto";

export interface SupplierCsvParseOptions {
  delimiter?: SupplierCsvDelimiterOption;
}

export interface SupplierCsvParseResult {
  headers: readonly string[];
  rows: readonly SupplierImportRawRow[];
  delimiter: SupplierCsvDelimiter;
}

function isEmptyRow(row: readonly string[]) {
  return row.every((cell) => cell.trim() === "");
}

function getDelimiterChar(delimiter: SupplierCsvDelimiter) {
  return SUPPLIER_CSV_DELIMITERS[delimiter];
}

export function getSupplierCsvDelimiterLabel(delimiter: SupplierCsvDelimiter) {
  switch (delimiter) {
    case "comma":
      return "comma";
    case "semicolon":
      return "semicolon";
    case "tab":
      return "tab";
  }
}

function parseCsvCells(
  csvText: string,
  delimiter: SupplierCsvDelimiter,
): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;
  let afterQuote = false;
  const delimiterChar = getDelimiterChar(delimiter);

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
      if (char === delimiterChar) {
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

    if (char === delimiterChar) {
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

function getDelimiterPriority(delimiter: SupplierCsvDelimiter) {
  switch (delimiter) {
    case "semicolon":
      return 3;
    case "comma":
      return 2;
    case "tab":
      return 1;
  }
}

function scoreDelimiterCandidate(input: {
  delimiter: SupplierCsvDelimiter;
  parsedRows: readonly string[][];
}) {
  const sampleRows = input.parsedRows.filter((row) => !isEmptyRow(row)).slice(0, 6);
  const headers = sampleRows[0] ?? [];
  const columnCount = headers.length;
  const consistentRows = sampleRows.filter(
    (row) => row.length === columnCount,
  ).length;
  const inconsistentRows = sampleRows.length - consistentRows;

  return {
    delimiter: input.delimiter,
    columnCount,
    score:
      columnCount * 12 +
      consistentRows * 8 -
      inconsistentRows * 10 +
      (columnCount > 1 ? 10 : -40),
  };
}

function detectCsvDelimiter(csvText: string): SupplierCsvDelimiter {
  const candidates = (
    Object.keys(SUPPLIER_CSV_DELIMITERS) as SupplierCsvDelimiter[]
  )
    .map((delimiter) => {
      try {
        return scoreDelimiterCandidate({
          delimiter,
          parsedRows: parseCsvCells(csvText, delimiter),
        });
      } catch {
        return {
          delimiter,
          columnCount: 0,
          score: Number.NEGATIVE_INFINITY,
        };
      }
    })
    .sort((left, right) => {
      const scoreDelta = right.score - left.score;
      if (Math.abs(scoreDelta) > 4) return scoreDelta;

      if (left.columnCount > 1 && right.columnCount > 1) {
        return (
          getDelimiterPriority(right.delimiter) -
          getDelimiterPriority(left.delimiter)
        );
      }

      if (left.columnCount !== right.columnCount) {
        return right.columnCount - left.columnCount;
      }

      return left.delimiter === "comma" ? -1 : right.delimiter === "comma" ? 1 : 0;
    });

  return candidates[0]?.delimiter ?? "comma";
}

export function parseSupplierCsvRows(
  csvText: string,
  options: SupplierCsvParseOptions = {},
): SupplierCsvParseResult {
  const delimiter =
    options.delimiter && options.delimiter !== "auto"
      ? options.delimiter
      : detectCsvDelimiter(csvText);
  const parsedRows = parseCsvCells(csvText, delimiter).filter(
    (row) => !isEmptyRow(row),
  );
  if (parsedRows.length === 0) {
    throw new Error("CSV must include a header row.");
  }

  const headers = parsedRows[0].map((header) => header.trim());
  if (headers.length === 0 || headers.every((header) => header === "")) {
    throw new Error("CSV header row is empty.");
  }
  if (headers.some((header) => header === "")) {
    throw new Error("CSV header row has an empty header.");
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

  return { headers, rows, delimiter };
}
