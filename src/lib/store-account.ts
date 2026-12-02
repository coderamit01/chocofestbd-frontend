import { toCustomerParcel } from "@/config/couriers";
import {
  ACTIVE_ORDER_STATUSES,
  ADDRESS_ICONS,
  BD_PHONE_PATTERN,
  DEFAULT_ADDRESS_ICON,
  ORDER_STATUS_META,
} from "@/config/store-account";
import { PRODUCT_IMAGE_FALLBACK } from "@/config/store-catalog";
import { methodLabel } from "@/lib/order-display";
import { formatDate, formatTaka } from "@/lib/utils";
import type { AccountStat, AddressErrors, AddressValues, ProfileErrors, ProfileValues, SavedAddress } from "@/types/store-account";
import type { ProductSummary } from "@/types/store-product";
import type { OrderStatus } from "@/types/status";
import type {
  CustomerOrder,
  CustomerOrderItem,
  ServerCustomerOrder,
  ServerCustomerOrderDetail,
  ServerOrderItem,
} from "@/types/store-order";

export const orderStatusMeta = (status: OrderStatus) => ORDER_STATUS_META[status];

export const isActiveOrder = (status: OrderStatus) => ACTIVE_ORDER_STATUSES.includes(status);

export const toOrderItem = ({ productName, productImage, quantity }: ServerOrderItem): CustomerOrderItem => ({
  name: productName,
  image: productImage ?? PRODUCT_IMAGE_FALLBACK,
  quantity,
});

export const toCustomerOrder = (order: ServerCustomerOrder): CustomerOrder => ({
  parcel: toCustomerParcel(order, order.recipientPhone),
  id: order.id,
  number: order.orderNumber,
  date: formatDate(order.createdAt),
  status: order.status,
  total: Number(order.total),
  payment: methodLabel(order.paymentMethod),
  items: order.items.map(toOrderItem),
});

export const filterOrders = (orders: CustomerOrder[], statuses?: OrderStatus[]) =>
  statuses ? orders.filter((order) => statuses.includes(order.status)) : orders;

export const itemCount = (items: CustomerOrderItem[]) => items.reduce((sum, item) => sum + item.quantity, 0);

export const itemsLabel = (count: number) => `${count} ${count === 1 ? "item" : "items"}`;

export const orderItemsLabel = ({ items }: CustomerOrder) => itemsLabel(itemCount(items));

export const orderTrackHref = ({ number }: CustomerOrder) => `/track-order?order=${encodeURIComponent(number)}`;

export const orderProducts = ({ items }: ServerCustomerOrderDetail) =>
  items.flatMap(({ productId, productName, productImage, unitPrice, quantity }) =>
    productId
      ? [
          {
            product: {
              id: productId,
              slug: "",
              name: productName,
              image: productImage ?? PRODUCT_IMAGE_FALLBACK,
              price: Number(unitPrice),
              stock: null,
            } satisfies ProductSummary,
            quantity,
          },
        ]
      : [],
  );

export const accountStats = (orders: CustomerOrder[], points: number | null): AccountStat[] => {
  const spent = orders.filter((order) => order.status === "DELIVERED").reduce((sum, order) => sum + order.total, 0);

  return [
    { label: "Orders", value: orders.length.toLocaleString("en-IN") },
    { label: "Total spent", value: formatTaka(spent) },
    ...(points === null ? [] : [{ label: "Reward points", value: points.toLocaleString("en-IN") }]),
  ];
};

export const addressIcon = (label: string | null) =>
  ADDRESS_ICONS[(label ?? "").trim().toLowerCase()] ?? DEFAULT_ADDRESS_ICON;

export const addressTitle = ({ label, area }: SavedAddress) => label || area;

export const addressLine = ({ address, area, district }: SavedAddress) => `${address}, ${area}, ${district}`;

export const toAddressValues = (address: SavedAddress): AddressValues => ({
  label: address.label ?? "",
  recipientName: address.recipientName,
  recipientPhone: address.recipientPhone,
  address: address.address,
  district: address.district,
  area: address.area,
  deliveryZoneId: address.deliveryZone.id,
});

export const toAddressPayload = (values: AddressValues): AddressValues => ({
  label: values.label.trim(),
  recipientName: values.recipientName.trim(),
  recipientPhone: values.recipientPhone.trim(),
  address: values.address.trim(),
  district: values.district,
  area: values.area,
  deliveryZoneId: values.deliveryZoneId,
});

export const validateAddress = (values: AddressValues): AddressErrors => {
  const errors: AddressErrors = {};
  if (values.recipientName.trim().length < 2) errors.recipientName = "Enter the recipient’s name";
  if (!BD_PHONE_PATTERN.test(values.recipientPhone.trim())) errors.recipientPhone = "Use the format 01XXXXXXXXX";
  if (values.address.trim().length < 5) errors.address = "Enter house, road and area details";
  if (!values.district) errors.district = "Select a district";
  if (!values.area) errors.area = "Select an area";
  if (!values.deliveryZoneId) errors.deliveryZoneId = "Select a delivery zone";
  return errors;
};

export const validateProfile = (values: ProfileValues): ProfileErrors => {
  const errors: ProfileErrors = {};
  if (values.name.trim().length < 2) errors.name = "Name must be at least 2 characters";
  if (values.phone.trim() && !BD_PHONE_PATTERN.test(values.phone.trim())) errors.phone = "Use the format 01XXXXXXXXX";
  return errors;
};

export const normalizePhone = (value: string) => value.replace(/\D/g, "").slice(0, 11);
