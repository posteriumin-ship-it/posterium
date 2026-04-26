"use server";

import { revalidatePath } from "next/cache";
import {
  isOwnerInquiryStatus,
  updateModelInquiryStatus,
  updateOwnerProductMeta,
  updateProductStatusOverride,
} from "@/lib/owner/queries";
import type { ModelAvailability } from "@/content/models";

function isModelAvailability(value: string): value is ModelAvailability {
  return value === "available" || value === "inquiry" || value === "sold-out";
}

export async function updateInquiryStatusAction(formData: FormData) {
  const inquiryId = String(formData.get("inquiry_id") ?? "");
  const status = String(formData.get("owner_status") ?? "");
  const note = String(formData.get("owner_note") ?? "");

  if (!inquiryId || !isOwnerInquiryStatus(status)) {
    return;
  }

  await updateModelInquiryStatus({
    id: inquiryId,
    status,
    note,
  });

  revalidatePath("/owner");
  revalidatePath("/owner/upiti");
  revalidatePath(`/owner/upiti/${inquiryId}`);
}

export async function updateProductStatusAction(formData: FormData) {
  const productId = String(formData.get("product_id") ?? "");
  const status = String(formData.get("active_status") ?? "");
  const contentStatus = String(formData.get("content_status") ?? "");
  const stockNote = String(formData.get("stock_note") ?? "");
  const incomingNote = String(formData.get("incoming_note") ?? "");
  const ownerNote = String(formData.get("owner_note") ?? "");

  if (
    !productId ||
    !isModelAvailability(status) ||
    !isModelAvailability(contentStatus)
  ) {
    return;
  }

  await updateProductStatusOverride({
    productId,
    status,
    note: null,
    contentStatus,
  });
  await updateOwnerProductMeta({
    productId,
    stockNote,
    incomingNote,
    ownerNote,
  });

  revalidatePath("/owner");
  revalidatePath("/owner/proizvodi");
  revalidatePath("/modeli");
  revalidatePath("/modeli/metalni");
  revalidatePath("/modeli/sklapanje");
}
