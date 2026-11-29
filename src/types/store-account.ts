import type { IconName } from "@/components/shared/icon";

export type AccountBadge = "orders" | "wishlist";

export type AccountTab = {
  label: string;
  href: string;
  icon: IconName;
  badge?: AccountBadge;
};

export type AccountStat = {
  label: string;
  value: string;
};

export type AddressZone = {
  id: string;
  name: string;
  charge: string;
  estimatedDays: string | null;
};

export type SavedAddress = {
  id: string;
  label: string | null;
  recipientName: string;
  recipientPhone: string;
  address: string;
  district: string;
  area: string;
  isDefault: boolean;
  deliveryZone: AddressZone;
};

export type LocationOption = {
  name: string;
  bnName: string;
};

export type AddressValues = {
  label: string;
  recipientName: string;
  recipientPhone: string;
  address: string;
  district: string;
  area: string;
  deliveryZoneId: string;
};

export type AddressErrors = Partial<Record<keyof AddressValues, string>>;

export type ProfileValues = {
  name: string;
  phone: string;
};

export type ProfileErrors = Partial<Record<keyof ProfileValues, string>>;
