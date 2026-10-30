import { IconCheck, IconX } from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface OffenceRecord {
  id: string;
  title: string;
  act: string;
  section: string;
  summary: string;
  punishment: string;
  isPunishable: boolean;
  cognizable: boolean;
  bailable: boolean;
  courtCanConsider: boolean;
}

function Flag({ label, on }: { label: string; on: boolean }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      {on ? (
        <IconCheck className="size-4 text-primary" />
      ) : (
        <IconX className="size-4 text-muted-foreground" />
      )}
      <span className={on ? "text-foreground" : "text-muted-foreground"}>
        {label}
      </span>
    </div>
  );
}

export function OffenceCard({
  offence,
  children,
}: {
  offence: OffenceRecord;
  children?: React.ReactNode;
}) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="space-y-2 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">
            {offence.act} · {offence.section}
          </Badge>
        </div>
        <CardTitle className="text-lg font-semibold tracking-tight">
          {offence.title}
        </CardTitle>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {offence.summary}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-md border border-border bg-muted/40 p-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Punishment
          </p>
          <p className="mt-1 text-sm text-foreground">{offence.punishment}</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <Flag label="Punishable under law" on={offence.isPunishable} />
          <Flag label="Court can consider the matter" on={offence.courtCanConsider} />
          <Flag label="Cognizable (police may arrest without warrant)" on={offence.cognizable} />
          <Flag label="Bailable" on={offence.bailable} />
        </div>
        {children}
      </CardContent>
    </Card>
  );
}
