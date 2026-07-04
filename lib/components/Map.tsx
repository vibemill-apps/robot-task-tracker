"use client";

import { useState } from "react";
import { Region, getIntensityColor } from "@/lib/data";

interface MapProps {
  regions: Region[];
  selectedId: string;
  onSelect: (id: string) => void;
}

// Layout as a grid of rectangles representing robot stations
// We'll create a 4-column layout with some rectangles spanning multiple columns
// to give an abstract geographic feel
const gridPositions: { id: string; x: number; y: number; w: number; h: number }[] = [
  { id: "arm-alpha", x: 0, y: 0, w: 2, h: 1 },
  { id: "arm-beta", x: 2, y: 0, w: 1, h: 1 },
  { id: "platform-gamma", x: 0, y: 1, w: 1, h: 2 },
  { id: "arm-delta", x: 1, y: 1, w: 1, h: 1 },
  { id: "platform-epsilon", x: 2, y: 1, w: 1, h: 1 },
  { id: "arm-zeta", x: 3, y: 0, w: 1, h: 1 },
  { id: "platform-eta", x: 3, y: 1, w: 1, h: 2 },
  { id: "arm-theta", x: 0, y: 3, w: 2, h: 1 },
];

const UNIT = 100; // pixels per grid unit
const GAP = 8;

export default function Map({ regions, selectedId, onSelect }: MapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Legend for failure rate intensity
  const legendItems = [
    { label: "Low failure", color: "rgb(0, 255, 50)" },
    { label: "Medium", color: "rgb(200, 200, 50)" },
    { label: "High failure", color: "rgb(255, 50, 50)" },
  ];

  const width = 4 * UNIT + 2 * GAP;
  const height = 4 * UNIT + 2 * GAP;

  return (
    <div className="relative w-full h-full max-h-[75vh] flex flex-col items-start">
      <svg
        viewBox={`0 0 ${width + 80} ${height + 20}`}
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Legend */}
        <g transform="translate(10, 4)">
          <text x="0" y="0" fill="#ccc" fontSize="10" fontWeight="bold">
            Deadline miss rate
          </text>
          {legendItems.map((item, i) => (
            <g key={i} transform={`translate(0, ${12 + i * 14})`}>
              <rect width="10" height="10" fill={item.color} rx="2" />
              <text x="14" y="9" fill="#ccc" fontSize="9">{item.label}</text>
            </g>
          ))}
        </g>

        {/* Regions */}
        {gridPositions.map((pos) => {
          const region = regions.find((r) => r.id === pos.id);
          if (!region) return null;
          const isSelected = region.id === selectedId;
          const isHovered = region.id === hoveredId;
          const x = pos.x * (UNIT + GAP) + 10;
          const y = pos.y * (UNIT + GAP) + 40; // offset for legend
          const w = pos.w * UNIT + (pos.w - 1) * GAP;
          const h = pos.h * UNIT + (pos.h - 1) * GAP;

          // Color by deadline miss rate (most critical)
          const intensityColor = getIntensityColor(region.deadlineMissRate);

          return (
            <g
              key={region.id}
              onClick={() => onSelect(region.id)}
              onMouseEnter={() => setHoveredId(region.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ cursor: "pointer" }}
            >
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx={6}
                fill={intensityColor}
                fillOpacity={isSelected ? 0.9 : isHovered ? 0.8 : 0.6}
                stroke={isSelected ? "#fff" : isHovered ? "#9cf" : "#555"}
                strokeWidth={isSelected ? 3 : isHovered ? 2 : 1}
              />
              <text
                x={x + w / 2}
                y={y + h / 2 - 4}
                textAnchor="middle"
                fill="white"
                fontSize={12}
                fontWeight="bold"
                pointerEvents="none"
              >
                {region.name}
              </text>
              <text
                x={x + w / 2}
                y={y + h / 2 + 12}
                textAnchor="middle"
                fill="white"
                fontSize={10}
                pointerEvents="none"
              >
                {region.tasksTotal} tasks
              </text>
            </g>
          );
        })}
      </svg>

      {/* Search input to highlight region */}
      <div className="mt-2 w-full">
        <input
          type="text"
          placeholder="Search region..."
          className="w-full px-3 py-1 bg-gray-800 border border-gray-700 rounded text-sm text-gray-200 focus:outline-none focus:border-cyan-500"
          onInput={(e) => {
            const value = (e.target as HTMLInputElement).value.toLowerCase();
            const found = regions.find((r) =>
              r.name.toLowerCase().includes(value)
            );
            if (found) {
              setHoveredId(found.id);
              onSelect(found.id);
            }
          }}
        />
      </div>
    </div>
  );
}
