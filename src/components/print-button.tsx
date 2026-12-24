"use client";

import { Icon } from "./icons";

export function PrintButton({ label }: { label: string }) {
  return <button type="button" className="button quiet" onClick={() => window.print()}><Icon name="printer" />{label}</button>;
}
