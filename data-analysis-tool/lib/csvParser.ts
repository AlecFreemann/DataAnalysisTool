import Papa from 'papaparse';
import { ToolType, SCHEMAS, ValidationSchema } from './dataValidation';

export interface ParseResult {
  data: Record<string, unknown>[];
  errors: string[];
}

export function parseCSV(file: File): Promise<ParseResult> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false,
      complete: (results) => {
        if (results.errors && results.errors.length > 0) {
          const errors = results.errors.map(
            (err) => `Parse error: ${err.message}`
          );
          resolve({ data: [], errors });
        } else {
          resolve({
            data: results.data as Record<string, unknown>[],
            errors: [],
          });
        }
      },
      error: (error) => {
        resolve({
          data: [],
          errors: [`Failed to parse CSV: ${error.message}`],
        });
      },
    });
  });
}

export function normalizeData(
  data: Record<string, unknown>[],
  toolType: ToolType
): Record<string, unknown>[] {
  const schema = SCHEMAS[toolType];

  return data.map((row) => {
    const normalized: Record<string, unknown> = {};

    for (const [column, expectedType] of Object.entries(schema.columnTypes)) {
      let value = row[column];

      if (value === null || value === undefined || value === '') {
        normalized[column] = null;
        continue;
      }

      // Convert to appropriate type
      if (expectedType === 'number') {
        normalized[column] = Number(value);
      } else if (expectedType === 'boolean') {
        const strValue = String(value).toLowerCase();
        normalized[column] =
          strValue === 'true' || strValue === 'yes' || strValue === '1';
      } else if (expectedType === 'date') {
        normalized[column] = new Date(String(value));
      } else {
        // string
        normalized[column] = String(value).trim();
      }
    }

    return normalized;
  });
}

export function getSchemaDescription(toolType: ToolType): string {
  return SCHEMAS[toolType].description;
}

export function getRequiredColumns(toolType: ToolType): string[] {
  return SCHEMAS[toolType].requiredColumns;
}
