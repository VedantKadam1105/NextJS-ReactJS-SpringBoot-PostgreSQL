"use client";

import { useFormStatus } from "react-dom";

type Props = {
  label: string;
  pendingLabel: string;
  className?: string;
  confirmMessage?: string;
};

export default function SubmitButton({ label, pendingLabel, className = "", confirmMessage }: Props) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className={`btn ${className}`}
      disabled={pending}
      onClick={(e) => {
        if (confirmMessage && !window.confirm(confirmMessage)) e.preventDefault();
      }}
    >
      {pending ? pendingLabel : label}
    </button>
  );
}