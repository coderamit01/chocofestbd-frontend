"use client";

import { useState, type ComponentProps } from "react";
import { CustomerInput } from "./customer-input";

type CustomerPasswordInputProps = Omit<ComponentProps<typeof CustomerInput>, "type">;

export function CustomerPasswordInput(props: CustomerPasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <CustomerInput {...props} type={visible ? "text" : "password"} className="pr-[70px]" />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((value) => !value)}
        className="absolute top-1/2 right-2 h-9 -translate-y-1/2 cursor-pointer rounded-[10px] border-0 bg-transparent px-2.5 font-sans text-[13px] leading-none font-medium text-[#5f5450]"
      >
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
