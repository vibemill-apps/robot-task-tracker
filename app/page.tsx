"use client";

import { useState } from "react";
import { regions } from "@/lib/data";
import Map from "@/lib/components/Map";
import Panel from "@/lib/components/Panel";

export default function Home() {
  const [selectedId, setSelectedId] = useState(regions[0].id);
  const selectedRegion = regions.find((r) => r.id === selectedId) || regions[0];

  return (
    <main className="h-screen w-screen flex overflow-hidden bg-gray-850 text-gray-100">
      {/* Map area — dominant */}
      <div className="flex-1 h-full p-4 min-w-0">
        <h1 className="text-2xl font-bold mb-2 text-cyan-300">
          Robot Task Scheduler
        </h1>
        <p className="text-sm text-gray-400 mb-4">
          Deadline backpressure &amp; failure recovery dashboard
        </p>
        <Map
          regions={regions}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>

      {/* Side panel */}
      <aside className="w-[30%] h-full border-l border-gray-800 p-4 overflow-y-auto bg-gray-900/50 backdrop-blur-sm">
        <Panel region={selectedRegion} />
      </aside>
    </main>
  );
}
