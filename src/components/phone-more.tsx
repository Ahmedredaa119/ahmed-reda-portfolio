"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "./icons";

type PhoneMoreProps = { more: string; less: string; className?: string; children: ReactNode };

/**
 * On phones, hides the children marked data-extra until "more" is pressed, so long sections stay short.
 * Wide screens always show everything and never see the button.
 */
export function PhoneMore({ more, less, className, children }: PhoneMoreProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`phone-more${className ? ` ${className}` : ""}`} data-open={open || undefined}>
      {children}
      <button type="button" className="button quiet see-more phone-more-button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? less : more}<Icon name="down" />
      </button>
    </div>
  );
}
