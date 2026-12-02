import { Check, Lock } from "lucide-react";

import { Project } from "../../types/project";

export function ProjectStatus({ status }: { status: Project["status"] }) {
  return (
    <span className="flex items-center gap-2 font-mono text-xs text-faint">
      {status === "Live" && (
        <span className="h-1.5 w-1.5 rounded-full bg-positive" aria-hidden="true" />
      )}
      {status === "NDA" && <Lock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />}
      {status === "Finished" && (
        <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
      )}
      {status}
    </span>
  );
}
