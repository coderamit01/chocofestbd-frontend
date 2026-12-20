import Link from "next/link";
import { customerAuthStyles } from "@/lib/customer-auth-styles";

type CustomerSwitchLinkProps = {
  question: string;
  label: string;
  href: string;
};

export function CustomerSwitchLink({ question, label, href }: CustomerSwitchLinkProps) {
  return (
    <p className={customerAuthStyles.note}>
      {question}{" "}
      <Link href={href} className={`${customerAuthStyles.link} text-[13.5px]`}>
        {label}
      </Link>
    </p>
  );
}
