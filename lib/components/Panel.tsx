"use client";

import { Region } from "@/lib/data";

interface PanelProps {
  region: Region;
}

export default function Panel({ region }: PanelProps) {
  const completedPercent = (region.completionRate * 100).toFixed(1);
  const failurePercent = (region.failureRate * 100).toFixed(1);
  const deadlineMissPercent = (region.deadlineMissRate * 100).toFixed(1);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-cyan-200 border-b border-gray-700 pb-2">
        {region.name}
      </h2>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-800 rounded p-3">
          <p className="text-xs text-gray-400 uppercase">Total Tasks</p>
          <p className="text-2xl font-bold text-white">{region.tasksTotal}</p>
        </div>
        <div className="bg-gray-800 rounded p-3">
          <p className="text-xs text-gray-400 uppercase">Completed</p>
          <p className="text-2xl font-bold text-green-400">
            {region.tasksCompleted}
          </p>
        </div>
        <div className="bg-gray-800 rounded p-3">
          <p className="text-xs text-gray-400 uppercase">Failures</p>
          <p className="text-2xl font-bold text-red-400">
            {region.failureCount}
          </p>
        </div>
        <div className="bg-gray-800 rounded p-3">
          <p className="text-xs text-gray-400 uppercase">Deadline Misses</p>
          <p className="text-2xl font-bold text-orange-400">
            {region.deadlineMisses}
          </p>
        </div>
      </div>

      {/* Rates */}
      <div className="bg-gray-800 rounded p-3 space-y-2">
        <h3 className="text-sm font-semibold text-gray-300">Success Metrics</h3>
        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Completion</span>
          <span className="text-sm font-mono text-green-400">
            {completedPercent}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Failure</span>
          <span className="text-sm font-mono text-red-400">
            {failurePercent}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Deadline Miss</span>
          <span className="text-sm font-mono text-orange-400">
            {deadlineMissPercent}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Retry Rate</span>
          <span className="text-sm font-mono text-yellow-400">
            {region.retryRate}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Avg Duration</span>
          <span className="text-sm font-mono text-cyan-400">
            {region.avgDuration} min
          </span>
        </div>
      </div>

      {/* Mini-chart: completed vs total bar */}
      <div className="bg-gray-800 rounded p-3">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">
          Completion Bar
        </h3>
        <div className="w-full h-4 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-green-400 rounded-full transition-all duration-300"
            style={{ width: `${completedPercent}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">
          {region.tasksCompleted} / {region.tasksTotal} tasks
        </p>
      </div>

      {/* Additional info */}
      <div className="bg-gray-800 rounded p-3 text-sm text-gray-400">
        {region.id === "arm-zeta" ? (
          <p className="text-red-400 font-semibold">⚠ Currently offline — no data</p>
        ) : region.failureRate > 0.15 ? (
          <p className="text-orange-400">
            ⚠ High failure rate — consider maintenance
          </p>
        ) : (
          <p>✅ Operating normally</p>
        )}
      </div>
    </div>
  );
}
