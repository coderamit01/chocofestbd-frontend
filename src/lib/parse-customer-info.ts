import { toEnglishDigits } from "@/lib/order-display";

export type CustomerInfo = { name: string; phone: string; address: string };

const PHONE = /(?:\+?88)?(01[3-9]\d{8})/;
const LOOSE_PHONE = /(\+?88[\s-]?)?01[3-9](?:[\s-]*\d){8}/;
const LONG_NUMBER = /\d{6,}/;
const NAME_LABEL = /^(?:name|নাম)\s*[:：-]?\s*/i;
const ADDRESS_LABEL = /^(?:address|addr|ঠিকানা)\s*[:：-]?\s*/i;
const PHONE_LABEL = /^(?:phone|mobile|number|ফোন|মোবাইল|নম্বর)\s*[:：-]?\s*/i;
const ADDRESS_WORDS = /(road|house|flat|holding|sector|block|thana|district|dhaka|রোড|বাড়ি|বাসা|ফ্ল্যাট|ঢাকা|জেলা|থানা)/i;
const MAX_NAME_LENGTH = 40;

const withoutSpaces = (text: string) => toEnglishDigits(text).replace(/[\s\-()]/g, "");
const hasNumber = (text: string) => LONG_NUMBER.test(withoutSpaces(text));
const looksLikeName = (text: string) => text.length <= MAX_NAME_LENGTH && !/[\d০-৯]/.test(text);
const trimSeparators = (text: string) => text.replace(/^[,:\-\s]+|[,:\-\s]+$/g, "");

const splitParts = (text: string) => {
  const lines = text
    .split(/\n|;/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length !== 1 || !lines[0].includes(",")) return lines;

  return lines[0]
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .reduce<string[]>((parts, part) => {
      const last = parts.at(-1);
      const joins = last !== undefined && parts.length > 1 && !hasNumber(part) && !hasNumber(last);
      return joins ? [...parts.slice(0, -1), `${last}, ${part}`] : [...parts, part];
    }, []);
};

export function parseCustomerInfo(text: string): CustomerInfo {
  let name = "";
  let phone = "";
  const address: string[] = [];

  for (const line of splitParts(text.normalize("NFC"))) {
    const number = withoutSpaces(line).match(PHONE);

    if (number && !phone) {
      phone = number[1];
      const rest = line.replace(PHONE_LABEL, "");
      const match = toEnglishDigits(rest).match(LOOSE_PHONE);
      if (!match) continue;
      const start = match.index ?? 0;
      const before = trimSeparators(rest.slice(0, start).replace(NAME_LABEL, ""));
      const after = trimSeparators(rest.slice(start + match[0].length).replace(ADDRESS_LABEL, ""));
      if (before && !name && looksLikeName(before)) name = before;
      else if (before) address.push(before);
      if (after) address.push(after);
    } else if (NAME_LABEL.test(line)) {
      name = line.replace(NAME_LABEL, "");
    } else if (ADDRESS_LABEL.test(line)) {
      address.push(line.replace(ADDRESS_LABEL, ""));
    } else if (!name && looksLikeName(line) && !ADDRESS_WORDS.test(line)) {
      name = line;
    } else {
      address.push(line);
    }
  }

  return { name, phone, address: address.join(", ") };
}
