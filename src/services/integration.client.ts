import { apiRequest } from "@/lib/api-client";
import type { IntegrationSettings } from "@/types/integration";

export const IntegrationClient = {
  uploadServiceAccount: (file: File) => {
    const formData = new FormData();
    formData.append("key", file);
    return apiRequest<IntegrationSettings>("/integrations/service-account", { method: "PUT", body: formData });
  },
};
