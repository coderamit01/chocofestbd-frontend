import type { BadgeVariant } from "@/components/ui/badge";
import { INTEGRATION_PATTERNS } from "@/config/integrations";
import type { IntegrationFields } from "@/types/integration";

type PatternKey = keyof typeof INTEGRATION_PATTERNS;

export const integrationFieldValid = (key: PatternKey, value: string) => !!value && INTEGRATION_PATTERNS[key].test(value);

export const integrationFieldError = (key: PatternKey, value: string, message: string) =>
  value && !INTEGRATION_PATTERNS[key].test(value) ? message : undefined;

export type ConnectionStatus = { variant: BadgeVariant; label: string };

/** Connected when every field is set, Needs setup when only some are. */
export const connectionStatus = (ok: boolean, started: boolean): ConnectionStatus =>
  ok
    ? { variant: "success", label: "Connected" }
    : started
      ? { variant: "warning", label: "Needs setup" }
      : { variant: "neutral", label: "Not connected" };

export const connectionChecks = (
  fields: IntegrationFields,
  { hasKey, hasToken }: { hasKey: boolean; hasToken: boolean }
) => ({
  ga: integrationFieldValid("gaMeasurementId", fields.gaMeasurementId) && integrationFieldValid("gaPropertyId", fields.gaPropertyId) && hasKey,
  gsc: integrationFieldValid("gscSite", fields.gscSite) && hasKey,
  meta:
    integrationFieldValid("metaPixelId", fields.metaPixelId) &&
    integrationFieldValid("metaAdAccountId", fields.metaAdAccountId) &&
    hasToken,
});

export const refreshLabel = (minutes: number) => (minutes === 60 ? "hour" : `${minutes} minutes`);
