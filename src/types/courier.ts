export type Courier = "PATHAO" | "STEADFAST";
export type CourierEnvironment = "sandbox" | "live";

export type CourierSettings = {
  defaultCourier: Courier | null;
  autoUpdateStatus: boolean;
  pathao: {
    enabled: boolean;
    environment: CourierEnvironment;
    clientId: string;
    username: string;
    storeId: number | null;
    defaultWeight: number;
    clientSecretSaved: boolean;
    passwordSaved: boolean;
    webhookUrl: string;
    webhookSecret: string;
  };
  steadfast: {
    enabled: boolean;
    apiKey: string;
    secretKeySaved: boolean;
    webhookUrl: string;
    webhookToken: string;
  };
};

/** Empty secrets keep the saved ones */
export type CourierSettingsPayload = {
  defaultCourier: Courier | null;
  autoUpdateStatus: boolean;
  pathao: Pick<CourierSettings["pathao"], "enabled" | "environment" | "clientId" | "username" | "storeId" | "defaultWeight"> & {
    clientSecret: string;
    password: string;
  };
  steadfast: Pick<CourierSettings["steadfast"], "enabled" | "apiKey"> & { secretKey: string };
};

export type PathaoStore = { store_id: number; store_name: string; store_address?: string; is_default_store?: number | boolean };
export type PathaoCity = { city_id: number; city_name: string };
export type PathaoZone = { zone_id: number; zone_name: string };
export type PathaoArea = { area_id: number; area_name: string };

export type CourierSendOptions = {
  defaultCourier: Courier | null;
  enabled: Record<Courier, boolean>;
  codAmount: number;
  quantity: number;
  description: string;
  pathao: {
    storeId: number | null;
    city: PathaoCity | null;
    zone: PathaoZone | null;
    area: PathaoArea | null;
    weight: number;
    environment: CourierEnvironment;
    error?: string;
  } | null;
};

export type PathaoDeliveryType = 48 | 12;
export type PathaoItemType = 2 | 1;

export type PathaoQuoteRequest = {
  storeId: number;
  cityId: number;
  zoneId: number;
  weight: number;
  deliveryType: PathaoDeliveryType;
  itemType: PathaoItemType;
};

export type PathaoQuote = { price: number | null; discount: number; codPercentage: number | null };

export type PathaoParcel = PathaoQuoteRequest & { areaId: number | null; quantity: number; description: string };

export type SendToCourierPayload = {
  courier: Courier;
  codAmount: number;
  note: string;
  pathao?: PathaoParcel;
};

export type CourierFraudCheck = {
  successRate: number | null;
  delivered: number | null;
  returned: number | null;
  reports: number | null;
};

export type CourierOptionsResult = { options: CourierSendOptions; error: null } | { options: null; error: string };

export type CourierBookingData = {
  options: Promise<CourierOptionsResult>;
  fraudCheck: Promise<CourierFraudCheck | null>;
};

export type CourierEvent = { id: string; courier: Courier; status: string; message: string | null; createdAt: string };

/** Parcel details on an order */
export type OrderCourierInfo = {
  courier: Courier | null;
  courierConsignmentId: string | null;
  courierTrackingCode: string | null;
  courierStatus: string | null;
};

export type AdminOrderCourierInfo = OrderCourierInfo & {
  courierCodAmount: string | null;
  courierFee: string | null;
  courierSentAt: string | null;
  courierUpdatedAt: string | null;
  courierEvents: CourierEvent[];
};

export type BulkCourierResult = {
  sent: number;
  failed: number;
  results: { orderId: string; orderNumber: string | null; ok: boolean; message: string }[];
};
