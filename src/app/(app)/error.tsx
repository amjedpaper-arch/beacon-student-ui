"use client";

import { useEffect } from "react";
import { Link } from "@/lib/router";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/student/states";
import { useTx } from "@/components/cv/cv-ui";

/** Page-level error boundary: the header and sidebar stay visible, only the page area shows the error. */
export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { tx } = useTx();
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <ErrorState onRetry={reset} action={<Button asChild variant="outline" className="rounded-full"><Link to="/">{tx("Back to dashboard", "العودة للوحة التحكم")}</Link></Button>} />
  );
}
