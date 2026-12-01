"use server";

import { revalidateTag } from "next/cache";
import { STORE_SETTINGS_TAG } from "@/config/store-settings";
import { ApiError, type ApiFieldError } from "@/lib/api-client";
import { IntegrationService } from "@/services/integration.service";
import type { ActionResult } from "@/types/api";
import type { IntegrationPayload, IntegrationSettings } from "@/types/integration";

export type SaveIntegrationsResult = ActionResult & {
  data: IntegrationSettings | null;
  fieldErrors: ApiFieldError[];
};

export async function saveIntegrationsAction(payload: IntegrationPayload): Promise<SaveIntegrationsResult> {
  try {
    const { data, message } = await IntegrationService.update(payload);
    // The store adds the GA4 and Pixel tags from these settings
    revalidateTag(STORE_SETTINGS_TAG, "max");
    return { success: true, message, data: data ?? null, fieldErrors: [] };
  } catch (error) {
    const apiError = error instanceof ApiError ? error : null;
    return {
      success: false,
      message: apiError?.message ?? "Something went wrong. Please try again.",
      data: null,
      fieldErrors: apiError?.fieldErrors ?? [],
    };
  }
}
