import { IconSearch } from "@tabler/icons-react";
import { useMemo, useState } from "react";

import { OffenceCard } from "@/components/offence-card";
import { Input } from "@/components/ui/input";
import { useActionQuery } from "@agent-native/core/client/hooks";
import { APP_TITLE } from "@/lib/app-config";

export function meta() {
  return [{ title: `Offence library · ${APP_TITLE}` }];
}

export default function LibraryRoute() {
  const [query, setQuery] = useState("");
  const { data: offences = [], isLoading } = useActionQuery("list-offences");

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return offences;
    return offences.filter((offence) =>
      [offence.title, offence.act, offence.section, offence.summary]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [offences, query]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-6 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Offence library
        </h1>
        <p className="text-muted-foreground">
          Browse offences, the Act and Section they fall under, and their punishments.
        </p>
      </header>

      <div className="relative">
        <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by offence, Act or Section"
          className="pl-9"
        />
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Loading offences…</p>}

      {!isLoading && visible.length === 0 && (
        <p className="text-sm text-muted-foreground">No offences match “{query}”.</p>
      )}

      <div className="space-y-4">
        {visible.map((offence) => (
          <OffenceCard key={offence.id} offence={offence} />
        ))}
      </div>
    </div>
  );
}
