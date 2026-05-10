"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import { recordClientEvent } from "@/lib/analytics/client";
import type { OwnerEventName } from "@/lib/owner/types";
import type { PosterPaymentMethod } from "@/lib/payments";
import {
  POSTER_DESIGN_CHOICES,
  POSTER_DIGITAL_TIER_OPTIONS,
  POSTER_EX_YU_COUNTRY_OPTIONS,
  POSTER_EX_YU_PRINT_OPTIONS,
  type PosterDesignSlug,
  type PosterDigitalTierValue,
  type PosterMoney,
  type PosterOfferTypeValue,
  type PosterOrderRegionValue,
  type PosterPrintOptionValue,
} from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";

type UploadPreview = {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
};

export interface PosterOrderInitialValues {
  orderRegion: PosterOrderRegionValue;
  offerType: PosterOfferTypeValue;
  digitalTier: PosterDigitalTierValue;
  printOption: PosterPrintOptionValue;
  designSlug: PosterDesignSlug;
  carMake: string;
  carModel: string;
  carYear: string;
  posterNotes: string;
}

const MAX_UPLOAD_PREVIEWS = 8;
const MAX_UPLOAD_PREVIEW_SIZE_BYTES = 15 * 1024 * 1024;
const ALLOWED_UPLOAD_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"];
const ALLOWED_UPLOAD_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

const INPUT_CLASS_NAME =
  "mt-2.5 w-full rounded-[18px] border border-ink-soft/10 bg-paper-cool px-4 py-3 font-serif text-[16px] leading-[1.5] text-ink-soft placeholder:text-ink-soft/36 transition-[border-color,box-shadow,background-color] duration-[180ms] focus:border-accent/34 focus:bg-[#fff9f3] focus:outline-none focus:shadow-[0_0_0_4px_rgb(231_111_81_/_0.08)]";

const ORDER_TRUST_ITEMS = [
  "No payment now",
  "Human-reviewed",
  "Free preview before payment",
  "Digital download worldwide",
  "Printed posters in Ex-YU/Balkan",
  "1 free minor revision",
] as const;

export function PosterOrderPage({
  initialValues,
}: {
  initialValues: PosterOrderInitialValues;
}) {
  const uploadUrlsRef = useRef<string[]>([]);
  const formStartTrackedRef = useRef(false);
  const photoInfoTrackedRef = useRef(false);
  const [orderRegion, setOrderRegion] = useState<PosterOrderRegionValue>(
    initialValues.orderRegion,
  );
  const [offerType, setOfferType] = useState<PosterOfferTypeValue>(
    initialValues.offerType,
  );
  const [digitalTier, setDigitalTier] = useState<PosterDigitalTierValue>(
    initialValues.digitalTier,
  );
  const [printOption, setPrintOption] = useState<PosterPrintOptionValue>(
    initialValues.printOption,
  );
  const [designSlug, setDesignSlug] = useState<PosterDesignSlug>(
    initialValues.designSlug,
  );
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [country, setCountry] = useState(
    initialValues.orderRegion === "ex_yu"
      ? POSTER_EX_YU_COUNTRY_OPTIONS[0]!.label
      : "",
  );
  const [carMake, setCarMake] = useState(initialValues.carMake);
  const [carModel, setCarModel] = useState(initialValues.carModel);
  const [carYear, setCarYear] = useState(initialValues.carYear);
  const [carTrim, setCarTrim] = useState("");
  const [carColor, setCarColor] = useState("");
  const [posterText, setPosterText] = useState("");
  const [posterNotes, setPosterNotes] = useState(initialValues.posterNotes);
  const [photoInstructions, setPhotoInstructions] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PosterPaymentMethod>("manual_payment");
  const [licenseAccepted, setLicenseAccepted] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [uploads, setUploads] = useState<UploadPreview[]>([]);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [nextStep, setNextStep] = useState("");
  const [responseTimeframe, setResponseTimeframe] = useState("");
  const [uploadNotice, setUploadNotice] = useState("");

  const isOutsideExYu = orderRegion === "outside_ex_yu";
  const isPrintOffer = orderRegion === "ex_yu" && offerType === "print_ex_yu";
  const selectedDesign = useMemo(
    () =>
      POSTER_DESIGN_CHOICES.find((choice) => choice.slug === designSlug) ??
      POSTER_DESIGN_CHOICES[0]!,
    [designSlug],
  );
  const selectedTier = useMemo(
    () =>
      POSTER_DIGITAL_TIER_OPTIONS.find((tier) => tier.value === digitalTier) ??
      POSTER_DIGITAL_TIER_OPTIONS[0]!,
    [digitalTier],
  );
  const selectedPrintOption = useMemo(
    () =>
      POSTER_EX_YU_PRINT_OPTIONS.find((option) => option.value === printOption) ??
      POSTER_EX_YU_PRINT_OPTIONS[0]!,
    [printOption],
  );
  const selectedCountry = POSTER_EX_YU_COUNTRY_OPTIONS.find(
    (item) => item.label === country,
  );
  const isKosovoManualReview =
    isPrintOffer && selectedCountry?.status === "manual_review";
  const displayPrice = isPrintOffer
    ? selectedPrintOption.price
    : selectedTier.price;
  const priceLabel = isKosovoManualReview
    ? "Manual review / on request"
    : displayPrice
      ? formatPosterMoney(displayPrice)
      : "On request";

  function getAnalyticsOfferType() {
    return orderRegion === "ex_yu" && offerType === "print_ex_yu"
      ? "print_ex_yu"
      : "digital";
  }

  function trackPosterFunnelEvent(eventName: OwnerEventName, surface: string) {
    recordClientEvent({
      eventName,
      surface,
    });
  }

  function trackFormStart() {
    if (formStartTrackedRef.current) return;

    formStartTrackedRef.current = true;
    trackPosterFunnelEvent(
      "poster_form_start",
      `poster-order:form-start:${orderRegion}:${getAnalyticsOfferType()}`,
    );
  }

  function trackPhotoInfoAdded(surface: string) {
    if (photoInfoTrackedRef.current) return;

    photoInfoTrackedRef.current = true;
    trackPosterFunnelEvent("poster_photo_info_added", surface);
  }

  function handleRegionSelect(value: string) {
    const nextRegion = value as PosterOrderRegionValue;

    trackFormStart();
    trackPosterFunnelEvent(
      "poster_region_select",
      `poster-order:region:${nextRegion}`,
    );
    setOrderRegion(nextRegion);
  }

  function handleOfferSelect(value: string) {
    const nextOffer = value as PosterOfferTypeValue;

    trackFormStart();
    trackPosterFunnelEvent(
      "poster_offer_select",
      `poster-order:offer:${nextOffer}`,
    );
    setOfferType(nextOffer);
  }

  function handleDigitalTierSelect(value: string) {
    const nextTier = value as PosterDigitalTierValue;

    trackFormStart();
    trackPosterFunnelEvent(
      "poster_digital_tier_select",
      `poster-order:digital-tier:${nextTier}`,
    );
    setDigitalTier(nextTier);
  }

  function handlePrintOptionSelect(value: string) {
    const nextPrintOption = value as PosterPrintOptionValue;

    trackFormStart();
    trackPosterFunnelEvent(
      "poster_print_option_select",
      `poster-order:print-option:${nextPrintOption}`,
    );
    setPrintOption(nextPrintOption);
  }

  function handlePaymentPreferenceSelect(value: PosterPaymentMethod) {
    trackFormStart();
    trackPosterFunnelEvent(
      "poster_payment_preference_select",
      `poster-order:payment-preference:${value}`,
    );
    setPaymentMethod(value);
  }

  function handlePhotoInstructionsChange(value: string) {
    setPhotoInstructions(value);
    if (value.trim()) {
      trackFormStart();
      trackPhotoInfoAdded("poster-order:photo-instructions");
    }
  }

  useEffect(() => {
    if (orderRegion === "outside_ex_yu") {
      setOfferType("digital");
      setPaymentMethod("manual_payment");
      return;
    }

    setCountry((current) => current || POSTER_EX_YU_COUNTRY_OPTIONS[0]!.label);
  }, [orderRegion]);

  useEffect(() => {
    return () => {
      uploadUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  function handleUploadChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;

    trackFormStart();
    trackPhotoInfoAdded("poster-order:photo-upload");

    const uploadErrors: string[] = [];
    const availableSlots = MAX_UPLOAD_PREVIEWS - uploads.length;

    if (availableSlots <= 0) {
      uploadErrors.push(`You can add up to ${MAX_UPLOAD_PREVIEWS} photo references.`);
    }

    const validFiles = files.slice(0, Math.max(0, availableSlots)).filter((file) => {
      const fileErrors = validatePreviewFile(file);
      uploadErrors.push(...fileErrors);
      return fileErrors.length === 0;
    });

    if (files.length > availableSlots && availableSlots > 0) {
      uploadErrors.push(`You can add ${availableSlots} more photo reference(s).`);
    }

    if (uploadErrors.length > 0) {
      setStatus("error");
      setFormErrors(uploadErrors);
      setMessage("Check the photo references and try again.");
    } else {
      setFormErrors([]);
      setMessage("");
      if (status === "error") setStatus("idle");
    }

    const nextUploads = validFiles.map((file, index) => {
      const url = URL.createObjectURL(file);
      uploadUrlsRef.current.push(url);

      return {
        id: `${file.name}-${file.lastModified}-${file.size}-${index}`,
        name: file.name,
        size: file.size,
        type: file.type,
        url,
      };
    });

    if (nextUploads.length > 0) {
      setUploads((current) => [...current, ...nextUploads]);
    }

    event.target.value = "";
  }

  function removeUpload(uploadId: string) {
    setUploads((current) => {
      const upload = current.find((item) => item.id === uploadId);

      if (upload) {
        URL.revokeObjectURL(upload.url);
        uploadUrlsRef.current = uploadUrlsRef.current.filter(
          (url) => url !== upload.url,
        );
      }

      return current.filter((item) => item.id !== uploadId);
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    trackPosterFunnelEvent(
      "poster_request_submit_attempt",
      `poster-order:submit-attempt:${orderRegion}:${getAnalyticsOfferType()}`,
    );

    const clientErrors = validateClientOrder({
      customerName,
      customerEmail,
      country,
      carMake,
      carModel,
      carYear,
      designSlug,
      digitalTier,
      isPrintOffer,
      printOption,
      uploads,
      photoInstructions,
      phone,
      city,
      address,
      paymentMethod,
      licenseAccepted,
    });

    if (clientErrors.length > 0) {
      trackPosterFunnelEvent(
        "poster_request_submit_error",
        `poster-order:submit-error:client-validation:${orderRegion}:${getAnalyticsOfferType()}`,
      );
      setStatus("error");
      setFormErrors(clientErrors);
      setMessage("Check the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");
    setMessage("");
    setFormErrors([]);

    try {
      const printConfig = isPrintOffer ? selectedPrintOption : null;
      const response = await fetch("/api/poster-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderRegion,
          offerType: isPrintOffer ? "print_ex_yu" : "digital",
          designSlug,
          designTitle: selectedDesign.title,
          digitalTier,
          printOption: isPrintOffer ? printOption : undefined,
          productType: isPrintOffer ? "physical" : "digital",
          material: printConfig?.material ?? "",
          size: printConfig?.size ?? "",
          quantity: 1,
          carModel: `${carMake} ${carModel} ${carYear}`.trim(),
          car: {
            make: carMake,
            model: carModel,
            year: carYear,
            trim: carTrim,
            color: carColor,
          },
          posterText,
          posterNotes,
          photoInstructions,
          licenseAccepted,
          marketingConsent,
          customer: {
            name: customerName,
            email: customerEmail,
            phone: isPrintOffer ? phone : "",
            country,
            city: isPrintOffer ? city : "",
            address: isPrintOffer ? address : "",
            postalCode: isPrintOffer ? postalCode : "",
          },
          paymentMethod: isPrintOffer ? paymentMethod : "manual_payment",
          uploads: uploads.map((upload) => ({
            name: upload.name,
            size: upload.size,
            type: upload.type,
          })),
          antiSpam: { website },
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        orderId?: string;
        errors?: string[];
        payment?: { message?: string };
        nextStep?: string;
        responseTimeframe?: string;
        uploadNotice?: string;
      };

      if (!response.ok || !data.ok) {
        throw new Error(data.errors?.join(" ") || "The request was not sent.");
      }

      setOrderId(data.orderId ?? null);
      trackPosterFunnelEvent(
        "poster_request_submit_success",
        `poster-order:submit-success:${orderRegion}:${getAnalyticsOfferType()}`,
      );
      setStatus("success");
      setFormErrors([]);
      setNextStep(data.nextStep ?? "");
      setResponseTimeframe(data.responseTimeframe ?? "");
      setUploadNotice(data.uploadNotice ?? "");
      setMessage(
        data.payment?.message ??
          "Your request was received. No payment is required at this stage.",
      );
    } catch (error) {
      trackPosterFunnelEvent(
        "poster_request_submit_error",
        `poster-order:submit-error:server:${orderRegion}:${getAnalyticsOfferType()}`,
      );
      const errorMessage =
        error instanceof Error
          ? error.message
          : "The request was not sent. Check the details and try again.";
      setStatus("error");
      setFormErrors([errorMessage]);
      setMessage(errorMessage);
    }
  }

  return (
    <>
      <TrackedPageView eventName="poster_order_view" surface="poster-order" />
      <main className="min-h-screen bg-paper-warm text-ink-soft">
      <section className="border-b border-ink-soft/8 bg-[linear-gradient(180deg,#fff5ea_0%,#f4ecdf_100%)]">
        <div className="mx-auto grid max-w-[var(--container-page)] gap-8 px-6 pb-10 pt-20 md:px-10 md:pb-14 md:pt-24 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
          <div className="max-w-[760px]">
            <p className="caption text-accent">Posterium request flow</p>
            <h1 className="display mt-4 font-serif text-[clamp(38px,8vw,72px)] text-ink-soft">
              Start your custom car poster.
            </h1>
            <p className="mt-5 max-w-[58ch] font-serif text-[17px] leading-[1.62] text-ink-soft/78 md:text-[19px]">
              Request a digital poster anywhere in the world, or choose Print +
              Digital across Ex-YU/Balkan. We review the brief first, send a
              preview, then confirm manual payment instructions, a link or
              invoice before final delivery.
            </p>
          </div>

          <aside className="rounded-[4px] border border-ink-soft/10 bg-paper-cool p-5 md:p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/44">
              Current selection
            </p>
            <p className="mt-4 font-serif text-[22px] leading-[1.12] text-ink-soft">
              {isPrintOffer ? selectedPrintOption.label : selectedTier.label}
            </p>
            <p className="mt-2 font-serif text-[15px] leading-[1.5] text-ink-soft/62">
              {isPrintOffer
                ? "Print + Digital is available only across Ex-YU/Balkan."
                : "Digital file only. Print locally from the delivered files."}
            </p>
            <p className="mt-4 font-serif text-[30px] leading-none text-ink-soft">
              {priceLabel}
            </p>
          </aside>
        </div>
      </section>

      <form onSubmit={handleSubmit} onChange={() => trackFormStart()} noValidate>
        <div className="sr-only" aria-hidden="true">
          <label>
            Website
            <input
              name="website"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        <div className="mx-auto grid max-w-[var(--container-page)] gap-6 px-6 py-10 md:px-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          <div className="space-y-6">
            <OrderPanel eyebrow="Step 01" title="Where are you ordering from?">
              <SegmentedButtons
                ariaLabel="Ordering region"
                value={orderRegion}
                options={[
                  {
                    value: "outside_ex_yu",
                    label: "Outside Ex-YU",
                    body: "Digital custom poster file only. You receive print-ready files and can print locally.",
                  },
                  {
                    value: "ex_yu",
                    label: "Ex-YU / Balkan",
                    body: "Choose a digital file or Print + Digital for supported local countries.",
                  },
                ]}
                onChange={handleRegionSelect}
              />

              {isOutsideExYu ? (
                <InfoNote>
                  Digital custom poster file only. You will receive a
                  print-ready file and can print it locally.
                </InfoNote>
              ) : (
                <>
                  <div className="mt-5">
                    <SegmentedButtons
                      ariaLabel="Poster offer type"
                      value={offerType}
                      options={[
                        {
                          value: "digital",
                          label: "Digital file",
                          body: "Digital delivery by email after preview and approval.",
                        },
                        {
                          value: "print_ex_yu",
                          label: "Print + Digital",
                          body: "Printed poster plus digital file. No global physical shipping.",
                        },
                      ]}
                      onChange={handleOfferSelect}
                    />
                  </div>
                  {selectedCountry?.status === "manual_review" && (
                    <InfoNote>
                      Kosovo is on request: we manually confirm price,
                      delivery and payment method before any payment.
                    </InfoNote>
                  )}
                </>
              )}

              <InfoNote>
                No payment now. We review your request first, send a preview,
                then confirm payment before final delivery.
              </InfoNote>

              <div
                aria-label="Posterium trust points"
                className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3"
              >
                {ORDER_TRUST_ITEMS.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-ink-soft/10 bg-paper-cool px-3 py-2 text-center font-mono text-[10px] uppercase leading-[1.35] tracking-[0.12em] text-ink-soft/58"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <TrackedLink
                  href="/posteri/digital"
                  eventName="poster_info_link_click"
                  surface="poster-order:info-link:digital"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink-soft/12 bg-paper-cool px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/62 transition-colors hover:border-ink-soft/22 hover:text-ink-soft"
                >
                  Learn about digital posters
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </TrackedLink>
                <TrackedLink
                  href="/posteri/printed-ex-yu"
                  eventName="poster_info_link_click"
                  surface="poster-order:info-link:printed-ex-yu"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink-soft/12 bg-paper-cool px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/62 transition-colors hover:border-ink-soft/22 hover:text-ink-soft"
                >
                  Learn about printed Ex-YU posters
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </TrackedLink>
              </div>
            </OrderPanel>

            <OrderPanel eyebrow="Step 02" title="Customer">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Full name *">
                  <input
                    required
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    className={INPUT_CLASS_NAME}
                    autoComplete="name"
                  />
                </Field>
                <Field label="Email *">
                  <input
                    required
                    type="email"
                    value={customerEmail}
                    onChange={(event) => setCustomerEmail(event.target.value)}
                    className={INPUT_CLASS_NAME}
                    autoComplete="email"
                  />
                </Field>
                <Field label="Country *">
                  {orderRegion === "ex_yu" ? (
                    <select
                      value={country}
                      onChange={(event) => setCountry(event.target.value)}
                      className={INPUT_CLASS_NAME}
                    >
                      {POSTER_EX_YU_COUNTRY_OPTIONS.map((option) => (
                        <option key={option.value} value={option.label}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      required
                      value={country}
                      onChange={(event) => setCountry(event.target.value)}
                      className={INPUT_CLASS_NAME}
                      autoComplete="country-name"
                      placeholder="Your country"
                    />
                  )}
                </Field>
              </div>
            </OrderPanel>

            <OrderPanel eyebrow="Step 03" title="Car">
              <div className="grid gap-5 md:grid-cols-3">
                <Field label="Car make *">
                  <input
                    required
                    value={carMake}
                    onChange={(event) => setCarMake(event.target.value)}
                    className={INPUT_CLASS_NAME}
                    placeholder="BMW"
                  />
                </Field>
                <Field label="Car model *">
                  <input
                    required
                    value={carModel}
                    onChange={(event) => setCarModel(event.target.value)}
                    className={INPUT_CLASS_NAME}
                    placeholder="M3 E46"
                  />
                </Field>
                <Field label="Year *">
                  <input
                    required
                    value={carYear}
                    onChange={(event) => setCarYear(event.target.value)}
                    className={INPUT_CLASS_NAME}
                    placeholder="2004"
                  />
                </Field>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <Field label="Trim/version">
                  <input
                    value={carTrim}
                    onChange={(event) => setCarTrim(event.target.value)}
                    className={INPUT_CLASS_NAME}
                    placeholder="Competition, GTI, RS..."
                  />
                </Field>
                <Field label="Color">
                  <input
                    value={carColor}
                    onChange={(event) => setCarColor(event.target.value)}
                    className={INPUT_CLASS_NAME}
                    placeholder="Alpine white, red, black..."
                  />
                </Field>
              </div>
            </OrderPanel>

            <OrderPanel eyebrow="Step 04" title="Creative brief">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Poster style *">
                  <select
                    value={designSlug}
                    onChange={(event) =>
                      setDesignSlug(event.target.value as PosterDesignSlug)
                    }
                    className={INPUT_CLASS_NAME}
                  >
                    {POSTER_DESIGN_CHOICES.map((choice) => (
                      <option key={choice.slug} value={choice.slug}>
                        {choice.title}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Personal text">
                  <input
                    value={posterText}
                    onChange={(event) => setPosterText(event.target.value)}
                    className={INPUT_CLASS_NAME}
                    placeholder="Nickname, model code, short quote..."
                  />
                </Field>
              </div>

              <InfoNote>
                Not sure if your photo is good enough? Send what you have and
                we&apos;ll review it. You can also paste Google Drive, Dropbox,
                WeTransfer or similar links.
              </InfoNote>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <Field label="Special request">
                  <textarea
                    value={posterNotes}
                    onChange={(event) => setPosterNotes(event.target.value)}
                    rows={5}
                    className={cn(INPUT_CLASS_NAME, "min-h-[148px] resize-y")}
                    placeholder="Mood, colors, details to keep, things to avoid..."
                  />
                </Field>
                <Field label="Add photo references or paste a link *">
                  <textarea
                    value={photoInstructions}
                    onChange={(event) =>
                      handlePhotoInstructionsChange(event.target.value)
                    }
                    rows={5}
                    className={cn(INPUT_CLASS_NAME, "min-h-[148px] resize-y")}
                    placeholder="Paste Google Drive, Dropbox, WeTransfer or photo links, or explain how you'll send photos after submission."
                  />
                </Field>
              </div>

              <InfoNote>
                Upload notice: the current request flow stores reference
                details and pasted links for review. After review, we may ask
                for original photo files by email, Google Drive, Dropbox or
                WeTransfer.
              </InfoNote>

              <div className="mt-5">
                <label
                  className="flex cursor-pointer flex-col items-center justify-center rounded-[22px] border border-dashed border-ink-soft/18 bg-paper-cool px-5 py-8 text-center transition-[border-color,background-color,box-shadow,transform] duration-[180ms] hover:-translate-y-0.5 hover:border-accent/34 hover:bg-accent/7 focus-within:border-accent/50 focus-within:bg-accent/7 focus-within:shadow-[0_0_0_4px_rgb(231_111_81_/_0.1)]"
                >
                  <span className="font-serif text-[20px] text-ink-soft">
                    Add photo references
                  </span>
                  <span className="mt-2 text-[13px] leading-[1.5] text-ink-soft/52">
                    Files shown here are reference details for review. If we
                    need original files, we&apos;ll ask after review by email,
                    Google Drive, Dropbox or WeTransfer.
                  </span>
                  <span className="mt-2 text-[13px] leading-[1.5] text-ink-soft/52">
                    JPG, PNG, WEBP or HEIC. Up to {MAX_UPLOAD_PREVIEWS} files,
                    max 15 MB each.
                  </span>
                  <span className="mt-2 text-[13px] leading-[1.5] text-ink-soft/52">
                    For best results: 3/4 angle, daylight, sharp focus,
                    original resolution.
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    aria-label="Add photo references"
                    className="sr-only"
                    onChange={handleUploadChange}
                  />
                </label>

                {uploads.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {uploads.map((upload) => (
                      <div
                        key={upload.id}
                        className="relative h-20 w-20 overflow-hidden rounded-[12px] border border-ink-soft/12 bg-paper-cool"
                      >
                        <img
                          src={upload.url}
                          alt={upload.name}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeUpload(upload.id)}
                          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink-deep/82 text-[13px] text-paper-warm"
                          aria-label={`Remove ${upload.name}`}
                        >
                          x
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <TrackedLink
                  href="/posteri/photo-guide"
                  eventName="poster_info_link_click"
                  surface="poster-order:info-link:photo-guide"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-ink-soft/12 px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/62 transition-colors hover:border-ink-soft/22 hover:text-ink-soft"
                >
                  Photo guide
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </TrackedLink>
              </div>
            </OrderPanel>

            <OrderPanel eyebrow="Step 05" title="Digital tier">
              <OptionCards
                ariaLabel="Digital tier"
                value={digitalTier}
                options={POSTER_DIGITAL_TIER_OPTIONS.map((tier) => ({
                  value: tier.value,
                  label: `${tier.label} — ${formatPosterMoney(tier.price)}`,
                  body: tier.features.join(" · "),
                }))}
                onChange={handleDigitalTierSelect}
              />
            </OrderPanel>

            {isPrintOffer && (
              <OrderPanel eyebrow="Step 06" title="Print + Digital details">
                <OptionCards
                  ariaLabel="Print option"
                  value={printOption}
                  options={POSTER_EX_YU_PRINT_OPTIONS.map((option) => ({
                    value: option.value,
                    label: `${option.label} — ${
                      isKosovoManualReview
                        ? "Manual review / on request"
                        : option.price
                          ? formatPosterMoney(option.price)
                          : "On request"
                    }`,
                    body: option.note,
                  }))}
                  onChange={handlePrintOptionSelect}
                />

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  <Field label="Delivery country *">
                    <select
                      value={country}
                      onChange={(event) => setCountry(event.target.value)}
                      className={INPUT_CLASS_NAME}
                    >
                      {POSTER_EX_YU_COUNTRY_OPTIONS.map((option) => (
                        <option key={option.value} value={option.label}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Phone *">
                    <input
                      required
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      className={INPUT_CLASS_NAME}
                      autoComplete="tel"
                    />
                  </Field>
                  <Field label="Shipping address *">
                    <input
                      required
                      value={address}
                      onChange={(event) => setAddress(event.target.value)}
                      className={INPUT_CLASS_NAME}
                      autoComplete="street-address"
                    />
                  </Field>
                  <Field label="City *">
                    <input
                      required
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      className={INPUT_CLASS_NAME}
                      autoComplete="address-level2"
                    />
                  </Field>
                  <Field label="Postal code">
                    <input
                      value={postalCode}
                      onChange={(event) => setPostalCode(event.target.value)}
                      className={INPUT_CLASS_NAME}
                      autoComplete="postal-code"
                    />
                  </Field>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/46">
                    Payment after preview <span className="text-accent">*</span>
                  </p>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    {[
                      {
                        value: "manual_payment",
                        label: "Payment link / manual invoice",
                        body: "Recommended request flow. We review the request and send payment instructions after preview.",
                      },
                      {
                        value: "cash_on_delivery",
                        label: "Cash on delivery request",
                        body: "Only where manually confirmed. This is not automatically available for every country.",
                      },
                    ].map((option) => (
                      <label
                        key={option.value}
                        className={cn(
                          "flex cursor-pointer gap-4 rounded-[20px] border p-4 transition-[border-color,background-color,transform] duration-[180ms]",
                          paymentMethod === option.value
                            ? "border-accent/42 bg-accent/8"
                            : "border-ink-soft/10 bg-paper-cool hover:border-ink-soft/18",
                        )}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={option.value}
                          checked={paymentMethod === option.value}
                          onChange={() =>
                            handlePaymentPreferenceSelect(
                              option.value as PosterPaymentMethod,
                            )
                          }
                          className="mt-1"
                        />
                        <span>
                          <span className="block font-serif text-[18px] leading-[1.2] text-ink-soft">
                            {option.label}
                          </span>
                          <span className="mt-1 block text-[13px] leading-[1.55] text-ink-soft/56">
                            {option.body}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </OrderPanel>
            )}

            <OrderPanel eyebrow="Final step" title="Consent">
              <label className="flex gap-4 rounded-[18px] border border-ink-soft/10 bg-paper-cool p-4">
                <input
                  type="checkbox"
                  checked={licenseAccepted}
                  onChange={(event) => setLicenseAccepted(event.target.checked)}
                  className="mt-1"
                />
                <span className="font-serif text-[15px] leading-[1.55] text-ink-soft/72">
                  I confirm I own or have permission to use the uploaded photo
                  and understand the final design is for personal use only.
                  <span className="ml-1 text-accent">*</span>
                </span>
              </label>
              <label className="mt-3 flex gap-4 rounded-[18px] border border-ink-soft/10 bg-paper-cool p-4">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(event) => setMarketingConsent(event.target.checked)}
                  className="mt-1"
                />
                <span className="font-serif text-[15px] leading-[1.55] text-ink-soft/72">
                  I agree to receive occasional Posterium updates and examples.
                </span>
              </label>
            </OrderPanel>
          </div>

          <aside className="lg:sticky lg:top-24">
            <div className="rounded-[4px] border border-ink-soft/10 bg-paper-cool p-5 shadow-[0_18px_46px_-34px_rgb(38_70_83_/_0.24)] md:p-6">
              <p className="caption text-accent">Request summary</p>
              {status === "success" && (
                <div className="mt-5 rounded-[18px] border border-accent/24 bg-accent/8 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    Request sent
                  </p>
                  {orderId && (
                    <p className="mt-2 font-serif text-[18px] leading-[1.25] text-ink-soft">
                      Request ID: {orderId}
                    </p>
                  )}
                  <p className="mt-3 font-serif text-[14px] leading-[1.55] text-ink-soft/70">
                    Your request was received. We will reply by email.
                  </p>
                  {nextStep && (
                    <p className="mt-2 font-serif text-[14px] leading-[1.55] text-ink-soft/70">
                      {nextStep}
                    </p>
                  )}
                  {responseTimeframe && (
                    <p className="mt-2 font-serif text-[14px] leading-[1.55] text-ink-soft/70">
                      {responseTimeframe}
                    </p>
                  )}
                  {uploadNotice && (
                    <p className="mt-2 font-serif text-[13px] leading-[1.5] text-ink-soft/58">
                      {uploadNotice}
                    </p>
                  )}
                </div>
              )}

              <dl className="mt-5 space-y-4">
                <SummaryRow
                  label="Region"
                  value={isOutsideExYu ? "Outside Ex-YU" : "Ex-YU / Balkan"}
                />
                <SummaryRow
                  label="Offer"
                  value={isPrintOffer ? "Print + Digital" : "Digital file"}
                />
                <SummaryRow label="Style" value={selectedDesign.title} />
                <SummaryRow label="Digital tier" value={selectedTier.shortLabel} />
                {isPrintOffer && (
                  <SummaryRow label="Print option" value={selectedPrintOption.label} />
                )}
                <SummaryRow label="Country" value={country || "-"} />
              </dl>

              <div className="mt-6 border-t border-ink-soft/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/44">
                  Estimated request value
                </p>
                <p className="mt-2 font-serif text-[34px] leading-none text-ink-soft">
                  {priceLabel}
                </p>
                <p className="mt-3 font-serif text-[13px] leading-[1.5] text-ink-soft/56">
                  No payment is required now. Manual review, preview and payment
                  instructions come first.
                </p>
              </div>

              <button
                type="submit"
                disabled={status === "submitting" || status === "success"}
                className={cn(
                  "mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full px-5",
                  "bg-accent text-paper-warm",
                  "font-mono text-[11px] uppercase tracking-[0.18em]",
                  "transition-[background-color,transform,box-shadow] duration-[180ms] hover:-translate-y-0.5 hover:bg-[#d86145] hover:shadow-[0_18px_34px_-24px_rgb(231_111_81_/_0.5)]",
                  "disabled:cursor-wait disabled:opacity-60 disabled:transform-none",
                )}
              >
                {status === "success"
                  ? "Request sent"
                  : status === "submitting"
                    ? "Sending..."
                    : "Submit poster request"}
              </button>

              <div aria-live="polite" className="mt-4">
                {message && (
                  <p
                    className={cn(
                      "rounded-[14px] border px-4 py-3 font-serif text-[14px] leading-[1.55]",
                      status === "success"
                        ? "border-accent/24 bg-accent/8 text-ink-soft"
                        : "border-red-500/20 bg-red-500/6 text-ink-soft",
                    )}
                  >
                    {message}
                  </p>
                )}
                {formErrors.length > 0 && (
                  <ul className="mt-3 space-y-2 rounded-[14px] border border-red-500/20 bg-red-500/6 px-4 py-3">
                    {formErrors.map((error) => (
                      <li
                        key={error}
                        className="font-serif text-[14px] leading-[1.45] text-ink-soft/76"
                      >
                        {error}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </aside>
        </div>
      </form>
      </main>
    </>
  );
}

function OrderPanel({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[4px] border border-ink-soft/10 bg-paper-warm p-5 shadow-[0_14px_36px_-32px_rgb(38_70_83_/_0.18)] md:p-7">
      <p className="caption text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-[30px] leading-[1.08] text-ink-soft md:text-[36px]">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  const required = label.includes("*");
  const cleanLabel = label.replace("*", "").trim();

  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/46">
        {cleanLabel}
        {required && <span className="ml-1 text-accent">*</span>}
      </span>
      {children}
    </label>
  );
}

function InfoNote({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 rounded-[18px] border border-accent/18 bg-accent/7 px-4 py-3">
      <p className="font-serif text-[15px] leading-[1.55] text-ink-soft/72">
        {children}
      </p>
    </div>
  );
}

function SegmentedButtons({
  ariaLabel,
  value,
  options,
  onChange,
}: {
  ariaLabel: string;
  value: string;
  options: readonly { value: string; label: string; body: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2" role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const active = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-[20px] border p-4 text-left transition-[border-color,background-color,transform] duration-[180ms]",
              active
                ? "border-accent/42 bg-accent/8"
                : "border-ink-soft/10 bg-paper-cool hover:-translate-y-0.5 hover:border-ink-soft/18",
            )}
          >
            <span className="block font-serif text-[19px] leading-[1.2] text-ink-soft">
              {option.label}
            </span>
            <span className="mt-1.5 block text-[13px] leading-[1.5] text-ink-soft/54">
              {option.body}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function OptionCards({
  ariaLabel,
  value,
  options,
  onChange,
}: {
  ariaLabel: string;
  value: string;
  options: readonly { value: string; label: string; body: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-3" role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const active = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-[20px] border p-4 text-left transition-[border-color,background-color,transform] duration-[180ms]",
              active
                ? "border-accent/42 bg-accent/8"
                : "border-ink-soft/10 bg-paper-cool hover:-translate-y-0.5 hover:border-ink-soft/18",
            )}
          >
            <span className="block font-serif text-[17px] leading-[1.2] text-ink-soft">
              {option.label}
            </span>
            <span className="mt-2 block text-[12px] leading-[1.5] text-ink-soft/54">
              {option.body}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-ink-soft/8 pt-4 first:border-t-0 first:pt-0">
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/42">
        {label}
      </dt>
      <dd className="text-right font-serif text-[16px] leading-[1.3] text-ink-soft">
        {value}
      </dd>
    </div>
  );
}

function validateClientOrder(input: {
  customerName: string;
  customerEmail: string;
  country: string;
  carMake: string;
  carModel: string;
  carYear: string;
  designSlug: string;
  digitalTier: string;
  isPrintOffer: boolean;
  printOption: string;
  uploads: readonly UploadPreview[];
  photoInstructions: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: PosterPaymentMethod;
  licenseAccepted: boolean;
}) {
  const errors: string[] = [];

  if (!input.customerName.trim()) errors.push("Enter your full name.");
  if (!isValidEmail(input.customerEmail)) errors.push("Enter a valid email address.");
  if (!input.country.trim()) errors.push("Choose your country.");
  if (!input.carMake.trim()) errors.push("Enter the car make.");
  if (!input.carModel.trim()) errors.push("Enter the car model.");
  if (!input.carYear.trim()) errors.push("Enter the car year.");
  if (!input.designSlug.trim()) errors.push("Choose a poster style.");
  if (!input.digitalTier.trim()) errors.push("Choose a digital tier.");
  if (input.uploads.length === 0 && !input.photoInstructions.trim()) {
    errors.push("Add at least one photo reference or paste a photo link/instructions.");
  }
  if (!input.licenseAccepted) {
    errors.push("Confirm that you own or have permission to use the photo.");
  }

  if (input.isPrintOffer) {
    if (!input.printOption.trim()) errors.push("Choose a print option.");
    if (!input.phone.trim()) errors.push("Enter your phone number.");
    if (!input.address.trim()) errors.push("Enter the shipping address.");
    if (!input.city.trim()) errors.push("Enter the delivery city.");
    if (!input.paymentMethod) errors.push("Choose a payment method.");
  }

  return errors;
}

function validatePreviewFile(file: File) {
  const errors: string[] = [];
  const normalizedType = file.type.trim().toLowerCase();
  const normalizedName = file.name.trim().toLowerCase();
  const allowedByType = normalizedType && ALLOWED_UPLOAD_TYPES.has(normalizedType);
  const allowedByExtension = ALLOWED_UPLOAD_EXTENSIONS.some((extension) =>
    normalizedName.endsWith(extension),
  );

  if (!allowedByType && !allowedByExtension) {
    errors.push(`${file.name} must be a JPG, PNG, WEBP, HEIC or HEIF file.`);
  }

  if (file.size <= 0) {
    errors.push(`${file.name} has an invalid file size.`);
  } else if (file.size > MAX_UPLOAD_PREVIEW_SIZE_BYTES) {
    errors.push(`${file.name} is larger than 15 MB.`);
  }

  return errors;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function formatPosterMoney(money: PosterMoney) {
  if (money.currency === "USD") {
    return `$${money.amount.toLocaleString("en-US")}`;
  }

  return `${money.amount.toLocaleString("sr-RS")} RSD`;
}
