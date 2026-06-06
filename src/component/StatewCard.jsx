import React from "react";
import { Card } from "@heroui/react";

export function StatewCard({ title, value, icon: Icon }) {
  return (
    <Card className="p-5 bg-[#161617] border border-neutral-800 rounded-2xl flex flex-col justify-between min-h-[160px] w-full transition-all hover:border-neutral-700">
      <div className="flex items-start">
        <div className="inline-flex items-center justify-center p-2.5 rounded-xl bg-neutral-800 text-neutral-400">
          <Icon className="size-5" />
        </div>
      </div>

      <Card.Header className="flex-col items-start p-0 mt-4 space-y-1">
        <Card.Description className="text-xs font-medium tracking-wide text-neutral-400/80">
          {title}
        </Card.Description>
        <Card.Title className="text-3xl font-semibold tracking-tight text-white">
          {value}
        </Card.Title>
      </Card.Header>
    </Card>
  );
}