import React from "react";
// Gravity UI Icons
import { File, Person, CircleCheck, Thunderbolt } from "@gravity-ui/icons";

import { StatewCard } from "@/component/StatewCard"; 

export default function RecruiterPage() {
    console.log('Reruiter page');
  const metrics = [
    { id: "total-posts", title: "Total Job Posts", value: "48", icon: File },
    { id: "total-applicants", title: "Total Applicants", value: "1,284", icon: Person },
    { id: "active-jobs", title: "Active Jobs", value: "18", icon: Thunderbolt },
    { id: "closed-jobs", title: "Jobs Closed", value: "32", icon: CircleCheck },
  ];

  return (
   
    <div className="dark w-full min-h-screen bg-[#0a0a0a] p-8 font-sans antialiased text-white">
      
      {/* Header text color changed to text-white */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-white">
          Welcome back, <span className="font-semibold text-neutral-400">Alex Sterling</span>
        </h1>
      </div>

      {/* Responsive Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl">
        {metrics.map((metric) => (
          <StatewCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            icon={metric.icon}
          />
        ))}
      </div>
    </div>
  );
}