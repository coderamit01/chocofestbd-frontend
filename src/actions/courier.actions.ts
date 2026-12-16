"use server";

import { refresh } from "next/cache";
import { ApiError, type ApiFieldError } from "@/lib/api-client";
import { CourierService } from "@/services/courier.service";
import type { ActionResult } from "@/types/api";
import type { BulkCourierResult, Courier, CourierSettings, CourierSettingsPayload, PathaoStore, SendToCourierPayload } from "@/types/courier";

type DataResult<T> = ActionResult & { data?: T; fieldErrors?: ApiFieldError[] };

const failure = (error: unknown) => ({
  success: false,
  message: error instanceof ApiError ? error.message : "Something went wrong. Please try again.",
  fieldErrors: error instanceof ApiError ? error.fieldErrors : [],
});

export async function saveCourierSettingsAction(payload: CourierSettingsPayload): Promise<DataResult<CourierSettings>> {
  try {
    const { data, message } = await CourierService.updateSettings(payload);
    return { success: true, message, data };
  } catch (error) {
    return failure(error);
  }
}

export async function testCourierAction(courier: Courier): Promise<DataResult<{ stores?: PathaoStore[]; balance?: number }>> {
  try {
    const { data, message } = await CourierService.test(courier);
    return { success: true, message, data };
  } catch (error) {
    return failure(error);
  }
}

export async function sendToCourierAction(orderId: string, payload: SendToCourierPayload): Promise<ActionResult> {
  try {
    const { message } = await CourierService.send(orderId, payload);
    refresh();
    return { success: true, message };
  } catch (error) {
    return failure(error);
  }
}

export async function sendOrdersToCourierAction(courier: Courier, orderIds: string[]): Promise<DataResult<BulkCourierResult>> {
  try {
    const { data, message } = await CourierService.sendBulk(courier, orderIds);
    refresh();
    return { success: true, message, data };
  } catch (error) {
    return failure(error);
  }
}

export async function requestCourierReturnAction(orderId: string): Promise<ActionResult> {
  try {
    const { message } = await CourierService.requestReturn(orderId);
    refresh();
    return { success: true, message };
  } catch (error) {
    return failure(error);
  }
}

export async function refreshCourierStatusAction(orderId: string): Promise<ActionResult> {
  try {
    const { message } = await CourierService.refresh(orderId);
    refresh();
    return { success: true, message };
  } catch (error) {
    return failure(error);
  }
}
