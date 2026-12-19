"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "@/src/assets/icons";
import { useUser } from "@/src/store/redux-toolkit/hooks";

type NotesPageHeadingProps = {
  title: string;
  description: string;
  count?: number;
};

const NotesPageHeading = ({ title, description, count }: NotesPageHeadingProps) => {
  const { isAuthenticated } = useUser();

  return (
    <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
          {count !== undefined && (
            <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
              {count} {count === 1 ? "note" : "notes"}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">{description}</p>
      </div>
      {isAuthenticated && count !== 0 && (
        <Button asChild className="w-full sm:w-auto">
          <Link href="/notes/add">
            <Plus className="size-4" />
            New note
          </Link>
        </Button>
      )}
    </header>
  );
};

export default NotesPageHeading;
