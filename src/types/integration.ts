export type RefreshMinutes = 15 | 30 | 60;

export type IntegrationFields = {
  gaMeasurementId: string;
  gaPropertyId: string;
  gscSite: string;
  /** Search Console HTML-tag verification code, added to the store pages */
  gscVerification: string;
  metaPixelId: string;
  metaAdAccountId: string;
  conversionsApi: boolean;
  refreshMinutes: RefreshMinutes;
};

/** What the server returns. Secrets never leave the server, only whether they are saved. */
export type IntegrationSettings = IntegrationFields & {
  metaAccessToken: { saved: boolean; endsWith: string | null };
  serviceAccount: { email: string; fileName: string } | null;
};

/** An empty token keeps the saved one. */
export type IntegrationPayload = IntegrationFields & { metaAccessToken: string };
