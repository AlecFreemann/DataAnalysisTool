import * as stats from 'simple-statistics';

export interface Statistics {
  mean: number;
  median: number;
  stdDev: number;
  min: number;
  max: number;
  q1: number;
  q3: number;
}

export function calculateStatistics(values: number[]): Statistics {
  const sorted = values.slice().sort((a, b) => a - b);
  const validValues = sorted.filter((v) => !isNaN(v) && v !== null);

  if (validValues.length === 0) {
    return {
      mean: 0,
      median: 0,
      stdDev: 0,
      min: 0,
      max: 0,
      q1: 0,
      q3: 0,
    };
  }

  return {
    mean: stats.mean(validValues),
    median: stats.median(validValues),
    stdDev: stats.standardDeviation(validValues),
    min: stats.min(validValues),
    max: stats.max(validValues),
    q1: stats.quantile(validValues, 0.25),
    q3: stats.quantile(validValues, 0.75),
  };
}

export interface KMeansCluster {
  centroid: number[];
  members: Record<string, unknown>[];
}

// Simple K-means clustering implementation
export function simpleKMeans(
  data: Record<string, unknown>[],
  numericColumns: string[],
  k: number = 3,
  maxIterations: number = 100
): KMeansCluster[] {
  if (data.length === 0 || numericColumns.length === 0) {
    return [];
  }

  // Limit k to data size
  const clusterCount = Math.min(k, data.length);

  // Extract numeric vectors
  const vectors = data.map((row) =>
    numericColumns.map((col) => {
      const val = row[col];
      return typeof val === 'number' ? val : Number(val) || 0;
    })
  );

  // Initialize centroids randomly
  let centroids: number[][] = [];
  const indices = new Set<number>();
  while (indices.size < clusterCount) {
    indices.add(Math.floor(Math.random() * vectors.length));
  }
  centroids = Array.from(indices).map((i) => [...vectors[i]]);

  // K-means iterations
  for (let iter = 0; iter < maxIterations; iter++) {
    // Assign points to nearest centroid
    const assignments = vectors.map((vector) => {
      let minDist = Infinity;
      let clusterIdx = 0;

      for (let i = 0; i < centroids.length; i++) {
        const dist = euclideanDistance(vector, centroids[i]);
        if (dist < minDist) {
          minDist = dist;
          clusterIdx = i;
        }
      }

      return clusterIdx;
    });

    // Calculate new centroids
    const newCentroids: number[][] = Array(clusterCount)
      .fill(null)
      .map(() => []);
    const clusterSizes: number[] = Array(clusterCount).fill(0);

    for (let i = 0; i < vectors.length; i++) {
      const clusterIdx = assignments[i];
      const vector = vectors[i];

      for (let d = 0; d < vector.length; d++) {
        newCentroids[clusterIdx][d] =
          (newCentroids[clusterIdx][d] || 0) + vector[d];
      }
      clusterSizes[clusterIdx]++;
    }

    // Average the centroids
    for (let i = 0; i < newCentroids.length; i++) {
      if (clusterSizes[i] > 0) {
        newCentroids[i] = newCentroids[i].map((v) => v / clusterSizes[i]);
      }
    }

    centroids = newCentroids;
  }

  // Final assignment and cluster formation
  const clusters: KMeansCluster[] = centroids.map(() => ({
    centroid: [],
    members: [],
  }));

  vectors.forEach((vector, dataIdx) => {
    let minDist = Infinity;
    let clusterIdx = 0;

    for (let i = 0; i < centroids.length; i++) {
      const dist = euclideanDistance(vector, centroids[i]);
      if (dist < minDist) {
        minDist = dist;
        clusterIdx = i;
      }
    }

    clusters[clusterIdx].members.push(data[dataIdx]);
    clusters[clusterIdx].centroid = centroids[clusterIdx];
  });

  return clusters.filter((c) => c.members.length > 0);
}

function euclideanDistance(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += Math.pow((a[i] || 0) - (b[i] || 0), 2);
  }
  return Math.sqrt(sum);
}

// Calculate correlation between two numeric columns
export function correlation(
  data: Record<string, unknown>[],
  col1: string,
  col2: string
): number {
  const values1: number[] = [];
  const values2: number[] = [];

  for (const row of data) {
    const v1 = row[col1];
    const v2 = row[col2];

    if (typeof v1 === 'number' && typeof v2 === 'number') {
      values1.push(v1);
      values2.push(v2);
    }
  }

  if (values1.length < 2) return 0;

  return stats.sampleCorrelation(values1, values2) || 0;
}

// Segment data into risk categories based on a scoring function
export interface RiskSegment {
  name: string;
  count: number;
  percentage: number;
  members: Record<string, unknown>[];
}

export function segmentByRisk(
  data: Record<string, unknown>[],
  scoringFn: (row: Record<string, unknown>) => number,
  thresholds: { low: number; medium: number; high: number }
): RiskSegment[] {
  const segments = {
    low: { name: 'Low Risk', members: [] as Record<string, unknown>[] },
    medium: {
      name: 'Medium Risk',
      members: [] as Record<string, unknown>[],
    },
    high: { name: 'High Risk', members: [] as Record<string, unknown>[] },
  };

  for (const row of data) {
    const score = scoringFn(row);

    if (score < thresholds.low) {
      segments.low.members.push(row);
    } else if (score < thresholds.medium) {
      segments.medium.members.push(row);
    } else {
      segments.high.members.push(row);
    }
  }

  const total = data.length;

  return [
    {
      ...segments.low,
      count: segments.low.members.length,
      percentage: total > 0 ? (segments.low.members.length / total) * 100 : 0,
    },
    {
      ...segments.medium,
      count: segments.medium.members.length,
      percentage: total > 0 ? (segments.medium.members.length / total) * 100 : 0,
    },
    {
      ...segments.high,
      count: segments.high.members.length,
      percentage: total > 0 ? (segments.high.members.length / total) * 100 : 0,
    },
  ];
}
