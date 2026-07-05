export interface Region {
  id: string;
  name: string;
  tasksTotal: number;
  tasksCompleted: number;
  failureCount: number;
  deadlineMisses: number;
  avgDuration: number; // minutes
  retryRate: number; // percentage of tasks that needed retry
  // computed fields for color intensity
  completionRate: number;
  failureRate: number;
  deadlineMissRate: number;
}

export const regions: Region[] = [
  {
    id: "arm-alpha",
    name: "Arm Alpha",
    tasksTotal: 340,
    tasksCompleted: 312,
    failureCount: 28,
    deadlineMisses: 12,
    avgDuration: 45,
    retryRate: 8.2,
  },
  {
    id: "arm-beta",
    name: "Arm Beta",
    tasksTotal: 280,
    tasksCompleted: 265,
    failureCount: 15,
    deadlineMisses: 8,
    avgDuration: 52,
    retryRate: 5.4,
  },
  {
    id: "platform-gamma",
    name: "Platform Gamma",
    tasksTotal: 410,
    tasksCompleted: 380,
    failureCount: 30,
    deadlineMisses: 22,
    avgDuration: 38,
    retryRate: 7.3,
  },
  {
    id: "arm-delta",
    name: "Arm Delta (new)",
    tasksTotal: 120,
    tasksCompleted: 95,
    failureCount: 25,
    deadlineMisses: 18,
    avgDuration: 68,
    retryRate: 20.8,
  },
  {
    id: "platform-epsilon",
    name: "Platform Epsilon",
    tasksTotal: 200,
    tasksCompleted: 195,
    failureCount: 5,
    deadlineMisses: 2,
    avgDuration: 30,
    retryRate: 2.5,
  },
  {
    id: "arm-zeta",
    name: "Arm Zeta (offline)",
    tasksTotal: 0,
    tasksCompleted: 0,
    failureCount: 0,
    deadlineMisses: 0,
    avgDuration: 0,
    retryRate: 0,
  },
  {
    id: "platform-eta",
    name: "Platform Eta",
    tasksTotal: 560,
    tasksCompleted: 523,
    failureCount: 37,
    deadlineMisses: 41,
    avgDuration: 55,
    retryRate: 6.6,
  },
  {
    id: "arm-theta",
    name: "Arm Theta",
    tasksTotal: 180,
    tasksCompleted: 170,
    failureCount: 10,
    deadlineMisses: 5,
    avgDuration: 42,
    retryRate: 5.6,
  },
].map((r) => ({
  ...r,
  completionRate: r.tasksTotal > 0 ? r.tasksCompleted / r.tasksTotal : 0,
  failureRate: r.tasksTotal > 0 ? r.failureCount / r.tasksTotal : 0,
  deadlineMissRate: r.tasksTotal > 0 ? r.deadlineMisses / r.tasksTotal : 0,
}));

export function getIntensityColor(rate: number): string {
  // rate from 0 to 1, red for high failure/miss, green for low
  const r = Math.min(255, Math.floor(255 * rate));
  const g = Math.min(255, Math.floor(255 * (1 - rate)));
  const b = 50;
  return `rgb(${r}, ${g}, ${b})`;
}
// works
// hmm
// trying
