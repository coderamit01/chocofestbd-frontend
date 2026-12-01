import { serverApiRequest } from "@/lib/server-api";
import type { IntegrationPayload, IntegrationSettings } from "@/types/integration";

export const IntegrationService = {
  get: () => serverApiRequest<IntegrationSettings>("/integrations"),

  update: (payload: IntegrationPayload) =>
    serverApiRequest<IntegrationSettings>("/integrations", { method: "PUT", body: JSON.stringify(payload) }),
};
