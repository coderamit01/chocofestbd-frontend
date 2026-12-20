import type { ReactNode } from "react";

type CustomerSubmitButtonProps = {
  pending: boolean;
  pendingLabel: string;
  children: ReactNode;
};

export function CustomerSubmitButton({ pending, pendingLabel, children }: CustomerSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending || undefined}
      className="h-13 w-full cursor-pointer rounded-[14px] border-0 bg-brand font-sans text-[15px] leading-none font-semibold text-white hover:bg-[#d9480b] disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
