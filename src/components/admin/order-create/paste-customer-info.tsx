"use client";

import { useState } from "react";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { formStyles } from "@/lib/form-styles";
import { parseCustomerInfo, type CustomerInfo } from "@/lib/parse-customer-info";
import { cn } from "@/lib/utils";

const PARTS = ["name", "phone", "address"] as const;

const DEFAULT_MESSAGE = { text: "Paste the message from Facebook, WhatsApp or a call note, then press Fill details.", className: "text-xs text-ink-3" };

const resultMessage = (info: CustomerInfo) => {
  const found = PARTS.filter((part) => info[part]);
  const missing = PARTS.filter((part) => !info[part]);
  if (!found.length) return { text: "Couldn’t find a name, phone or address in this text.", className: formStyles.error };
  return {
    text: `Filled ${found.join(", ")}${missing.length ? ` · couldn’t find ${missing.join(", ")}` : ""}. Check them below.`,
    className: formStyles.hint,
  };
};

export function PasteCustomerInfo({ onFill }: { onFill: (info: CustomerInfo) => void }) {
  const [text, setText] = useState("");
  const [message, setMessage] = useState(DEFAULT_MESSAGE);

  const clear = () => {
    setText("");
    setMessage(DEFAULT_MESSAGE);
  };

  const fill = () => {
    if (!text.trim()) {
      setMessage({ text: "Paste the customer’s details first.", className: formStyles.error });
      return;
    }
    const info = parseCustomerInfo(text);
    onFill(info);
    setMessage(resultMessage(info));
  };

  return (
    <div className="flex flex-col gap-2.5 rounded-[14px] border border-dashed border-[#f3c4a8] bg-[#fff8f3] p-4">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <label htmlFor="paste-customer" className={formStyles.label}>
          Paste customer info
        </label>
        <span className="text-xs text-ink-3">
          Name, phone and address in any order — English or <span className="font-bengali">বাংলা</span>
        </span>
      </div>
      <textarea
        id="paste-customer"
        placeholder={"Tanjila Rahman\n01712-458930\nHouse 12, Road 5, Dhanmondi, Dhaka"}
        value={text}
        onChange={(event) => setText(event.target.value)}
        className={cn(formStyles.textarea, "min-h-25 bg-white")}
      />
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <span role="status" className={message.className}>
          {message.text}
        </span>
        <span className="ml-auto flex items-center gap-2">
          {text.trim() && (
            <Button variant="ghost" size="sm" onClick={clear}>
              Clear
            </Button>
          )}
          <Button variant="dark" size="sm" onClick={fill}>
            <Icon name="check" strokeWidth={2.2} className="size-[15px]" />
            Fill details
          </Button>
        </span>
      </div>
    </div>
  );
}
