// Schema validation for CSV uploads

export type ToolType =
  | 'customerSegmentation'
  | 'marketBasket'
  | 'roiCalculator'
  | 'churnPrediction'
  | 'competitiveAnalysis';

export interface ValidationSchema {
  requiredColumns: string[];
  columnTypes: Record<string, 'string' | 'number' | 'boolean' | 'date'>;
  description: string;
}

export const SCHEMAS: Record<ToolType, ValidationSchema> = {
  customerSegmentation: {
    requiredColumns: [
      'customer_id',
      'total_spend',
      'purchase_count',
      'last_purchase_date',
      'product_categories_purchased',
    ],
    columnTypes: {
      customer_id: 'string',
      total_spend: 'number',
      purchase_count: 'number',
      last_purchase_date: 'date',
      product_categories_purchased: 'string',
    },
    description:
      'Customer behavioral metrics: ID, spend, purchase frequency, last purchase date, and product categories',
  },
  marketBasket: {
    requiredColumns: ['product_a', 'product_b', 'support', 'confidence', 'lift'],
    columnTypes: {
      product_a: 'string',
      product_b: 'string',
      support: 'number',
      confidence: 'number',
      lift: 'number',
    },
    description:
      'Pre-aggregated association rules: Product pairs with support, confidence, and lift metrics',
  },
  roiCalculator: {
    requiredColumns: ['investment', 'returns', 'timeframe_months', 'project_name'],
    columnTypes: {
      investment: 'number',
      returns: 'number',
      timeframe_months: 'number',
      project_name: 'string',
    },
    description:
      'Investment data: Amount invested, returns, timeframe in months, and project name',
  },
  churnPrediction: {
    requiredColumns: [
      'customer_id',
      'churn_status',
      'days_since_purchase',
      'support_tickets',
      'account_age_months',
      'monthly_spend',
    ],
    columnTypes: {
      customer_id: 'string',
      churn_status: 'boolean',
      days_since_purchase: 'number',
      support_tickets: 'number',
      account_age_months: 'number',
      monthly_spend: 'number',
    },
    description:
      'Customer churn indicators: ID, churn status, inactivity, support interactions, account age, and spending',
  },
  competitiveAnalysis: {
    requiredColumns: [
      'competitor_name',
      'market_share',
      'revenue',
      'customer_count',
      'avg_price',
      'satisfaction_score',
    ],
    columnTypes: {
      competitor_name: 'string',
      market_share: 'number',
      revenue: 'number',
      customer_count: 'number',
      avg_price: 'number',
      satisfaction_score: 'number',
    },
    description:
      'Competitor metrics: Name, market share %, revenue, customer count, average price, and satisfaction score',
  },
};

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateSchema(
  data: Record<string, unknown>[],
  toolType: ToolType
): ValidationResult {
  const errors: string[] = [];

  if (!data || data.length === 0) {
    return { valid: false, errors: ['File is empty or could not be parsed'] };
  }

  const schema = SCHEMAS[toolType];
  const headers = Object.keys(data[0]);

  // Check for required columns
  for (const column of schema.requiredColumns) {
    if (!headers.includes(column)) {
      errors.push(`Missing required column: "${column}"`);
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  // Validate data types (basic check)
  for (let i = 0; i < Math.min(data.length, 5); i++) {
    const row = data[i];
    for (const [column, expectedType] of Object.entries(schema.columnTypes)) {
      const value = row[column];

      if (value === null || value === undefined || value === '') {
        errors.push(
          `Row ${i + 1}: "${column}" is empty (all values required)`
        );
        continue;
      }

      if (expectedType === 'number') {
        if (isNaN(Number(value))) {
          errors.push(
            `Row ${i + 1}: "${column}" should be a number, got "${value}"`
          );
        }
      } else if (expectedType === 'boolean') {
        const strValue = String(value).toLowerCase();
        if (!['true', 'false', '0', '1', 'yes', 'no'].includes(strValue)) {
          errors.push(
            `Row ${i + 1}: "${column}" should be true/false, got "${value}"`
          );
        }
      } else if (expectedType === 'date') {
        // Basic date validation - just check it's parseable
        const parsed = new Date(String(value));
        if (isNaN(parsed.getTime())) {
          errors.push(
            `Row ${i + 1}: "${column}" should be a valid date, got "${value}"`
          );
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
