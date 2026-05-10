"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { Wordmark } from "@/components/chrome/Wordmark";
import type {
  PosterDigitalMarketValue,
  PosterMaterialValue,
  PosterMoney,
  PosterProductConfig,
  PosterProductOption,
  PosterProductTypeValue,
  PosterSizeValue,
} from "@/lib/poster-start";
import {
  POSTER_DIGITAL_PRICES,
  POSTER_PHYSICAL_PRICE_MATRIX,
  buildPosterOrderHref,
} from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";
import { StickyQuickAdd } from "./StickyQuickAdd";

const DIGITAL_PRODUCT_VALUE: PosterProductTypeValue = "digital";
const PHYSICAL_PRODUCT_VALUE: PosterProductTypeValue = "physical";
const DEFAULT_DIGITAL_MARKET: PosterDigitalMarketValue = "balkan";
const BALKAN_LOCALE_PREFIXES = [
  "sr",
  "hr",
  "bs",
  "mk",
  "sl",
  "sq",
  "me",
] as const;
const BALKAN_TIME_ZONES = new Set([
  "Europe/Belgrade",
  "Europe/Zagreb",
  "Europe/Sarajevo",
  "Europe/Skopje",
  "Europe/Ljubljana",
  "Europe/Podgorica",
  "Europe/Tirane",
  "Europe/Pristina",
]);

const INPUT_CLASS_NAME =
  "mt-2.5 w-full rounded-[22px] border border-ink-soft/10 bg-paper-cool px-4 py-3 font-serif text-[16px] leading-[1.5] text-ink-soft placeholder:text-ink-soft/36 transition-[border-color,box-shadow,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] focus:border-accent/34 focus:bg-[#fff9f3] focus:outline-none focus:shadow-[0_0_0_4px_rgb(231_111_81_/_0.08)]";

type UploadPreview = {
  id: string;
  name: string;
  url: string;
};

export function PosterProductConfigurator({
  product,
}: {
  product: PosterProductConfig;
}) {
  const router = useRouter();
  const visibleProductTypes = getVisibleOptions(product.productTypes);
  const visibleMaterialOptions = getVisibleOptions(product.materialOptions);
  const visibleSizeOptions = getVisibleOptions(product.sizeOptions);
  const defaultProductType =
    visibleProductTypes.find((option) => option.value === DIGITAL_PRODUCT_VALUE)
      ?.value ??
    visibleProductTypes[0]?.value ??
    DIGITAL_PRODUCT_VALUE;
  const defaultFrameType =
    visibleMaterialOptions[0]?.value ?? ("" as PosterMaterialValue | "");
  const defaultSize = visibleSizeOptions[0]?.value ?? ("" as PosterSizeValue | "");
  const uploadUrlsRef = useRef<string[]>([]);

  const [productType, setProductType] = useState<PosterProductTypeValue>(
    defaultProductType,
  );
  const [frameType, setFrameType] = useState<PosterMaterialValue | "">(
    defaultProductType === PHYSICAL_PRODUCT_VALUE ? defaultFrameType : "",
  );
  const [size, setSize] = useState<PosterSizeValue | "">(
    defaultProductType === PHYSICAL_PRODUCT_VALUE ? defaultSize : "",
  );
  const [digitalMarket, setDigitalMarket] =
    useState<PosterDigitalMarketValue>(DEFAULT_DIGITAL_MARKET);
  const [quantity, setQuantity] = useState(1);
  const [carModel, setCarModel] = useState("");
  const [details, setDetails] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<UploadPreview[]>([]);
  const [status, setStatus] = useState<"idle" | "opening">("idle");

  const isPhysical = productType === PHYSICAL_PRODUCT_VALUE;
  const computedPrice = getComputedPrice({
    digitalMarket,
    frameType,
    productType,
    quantity,
    size,
  });
  const unitPrice = getComputedPrice({
    digitalMarket,
    frameType,
    productType,
    quantity: 1,
    size,
  });
  const priceLabel = formatPosterMoney(computedPrice);
  const priceContextLabel = getPriceContextLabel({
    digitalMarket,
    frameType,
    productType,
    size,
  });
  const breakdownRows = getSummaryBreakdownRows({
    digitalMarket,
    frameType,
    productType,
    size,
    unitPrice,
  });
  const canAdd =
    carModel.trim().length > 0 &&
    (productType === DIGITAL_PRODUCT_VALUE || Boolean(frameType && size));
  const validationHint = getValidationHint({
    carModel,
    frameType,
    productType,
    size,
  });

  useEffect(() => {
    setDigitalMarket(resolveDigitalMarket());
  }, []);

  useEffect(() => {
    return () => {
      uploadUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  function continueToOrder() {
    if (!canAdd) return;

    setStatus("opening");
    router.push(
      buildPosterOrderHref(product.designSlug, {
        type: productType,
        material: frameType,
        size,
        qty: quantity,
        carModel: carModel.trim(),
        details: details.trim(),
      }),
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    continueToOrder();
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    setStatus("idle");

    const nextFiles = files.map((file, index) => {
      const url = URL.createObjectURL(file);
      uploadUrlsRef.current.push(url);

      return {
        id: `${file.name}-${file.lastModified}-${file.size}-${index}`,
        name: file.name,
        url,
      };
    });

    setSelectedFiles((current) => [...current, ...nextFiles]);
    event.target.value = "";
  }

  function handleRemoveFile(fileId: string) {
    setStatus("idle");
    setSelectedFiles((current) => {
      const fileToRemove = current.find((file) => file.id === fileId);

      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.url);
        uploadUrlsRef.current = uploadUrlsRef.current.filter(
          (url) => url !== fileToRemove.url,
        );
      }

      return current.filter((file) => file.id !== fileId);
    });
  }

  function handleQuantityChange(nextValue: number) {
    setQuantity(Math.max(1, Math.min(99, nextValue)));
    setStatus("idle");
  }

  function handleProductTypeChange(nextValue: PosterProductTypeValue) {
    setStatus("idle");
    setProductType(nextValue);

    if (nextValue === DIGITAL_PRODUCT_VALUE) {
      setFrameType("");
      setSize("");
      return;
    }

    setFrameType(defaultFrameType);
    setSize(defaultSize);
  }

  return (
    <div className="relative">
      <div className="mx-auto max-w-[1440px] xl:grid xl:grid-cols-[minmax(0,1fr)_480px]">
        <PosterVisualPreview
          product={product}
          carModel={carModel}
          productType={productType}
          size={size}
        />

        <div className="min-w-0 xl:h-[calc(100vh-57px)] xl:overflow-hidden">
          <form onSubmit={handleSubmit} className="flex h-full flex-col">
            <div className="flex min-h-0 flex-1 flex-col px-6 pb-0 pt-8 md:px-8 md:pt-9">
              <div className="border-b border-ink-soft/8 pb-7">
                <p className="caption text-accent">{product.eyebrow}</p>
                <h1 className="display mt-3.5 font-serif text-[clamp(36px,4vw,52px)] leading-[1.02] tracking-[-0.02em] text-ink-soft">
                  {product.title}
                </h1>
                <p className="mt-2.5 max-w-[42ch] font-serif text-[16px] leading-[1.65] text-ink-soft/74">
                  {product.shortStory}
                </p>
              </div>

              <div className="flex-1 xl:overflow-y-auto xl:pb-8">
                <ConfigSection label="Tip proizvoda">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <TypeCard
                      active={productType === DIGITAL_PRODUCT_VALUE}
                      icon={<ScreenIcon />}
                      name="Digitalni poster"
                      note="PDF + PNG · visoka rezolucija · worldwide"
                      onClick={() => handleProductTypeChange(DIGITAL_PRODUCT_VALUE)}
                    />
                    <TypeCard
                      active={productType === PHYSICAL_PRODUCT_VALUE}
                      icon={<FrameIcon />}
                      name="Fizički poster"
                      note="Štampan · Vinil ili ram · Balkan"
                      onClick={() => handleProductTypeChange(PHYSICAL_PRODUCT_VALUE)}
                    />
                  </div>
                </ConfigSection>

                {isPhysical && (
                  <>
                    <ConfigSection label="Materijal">
                      <OptionGroup
                        legend="Materijal"
                        name={`${product.productSlug}-frame-type`}
                        options={product.materialOptions}
                        value={frameType}
                        onChange={(nextValue) => {
                          setFrameType(nextValue);
                          setStatus("idle");
                        }}
                        getOptionLabel={(option) =>
                          option.value === "vinyl" ? "Vinil" : option.label
                        }
                      />
                    </ConfigSection>

                    <ConfigSection label="Dimenzija">
                      <OptionGroup
                        legend="Dimenzija"
                        name={`${product.productSlug}-size`}
                        options={product.sizeOptions}
                        value={size}
                        onChange={(nextValue) => {
                          setSize(nextValue);
                          setStatus("idle");
                        }}
                        getOptionLabel={(option) =>
                          `${option.value.replace("x", "×")} cm`
                        }
                      />
                    </ConfigSection>
                  </>
                )}

                {productType === DIGITAL_PRODUCT_VALUE && (
                  <ConfigSection>
                    <DigitalInfoCard market={digitalMarket} />
                  </ConfigSection>
                )}

                <ConfigSection label="Personalizacija postera">
                  <div className="space-y-4">
                    <Field label="Tačan naziv automobila *">
                      <input
                        id={`${product.productSlug}-car-model`}
                        name="car_model"
                        type="text"
                        required
                        value={carModel}
                        onChange={(event) => {
                          setCarModel(event.target.value);
                          setStatus("idle");
                        }}
                        placeholder="npr. BMW M3 E46 CSL"
                        className={INPUT_CLASS_NAME}
                      />
                    </Field>

                    <Field label="Dodatni detalji">
                      <textarea
                        id={`${product.productSlug}-details`}
                        name="poster_details"
                        rows={4}
                        value={details}
                        onChange={(event) => {
                          setDetails(event.target.value);
                          setStatus("idle");
                        }}
                        placeholder="Boja, felne, paket opreme, tekst na posteru..."
                        className={cn(INPUT_CLASS_NAME, "min-h-[120px] resize-y")}
                      />
                    </Field>
                  </div>
                </ConfigSection>

                <ConfigSection label="Upload i reference">
                  <Link
                    href="#poster-product-photo-guide"
                    className="inline-flex items-center gap-2 self-start font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/54 transition-colors hover:text-accent"
                  >
                    <span>Pogledaj vodič za fotografije</span>
                    <span aria-hidden="true">→</span>
                  </Link>

                  <UploadZone
                    inputId={`${product.productSlug}-upload`}
                    files={selectedFiles}
                    onChange={handleFileChange}
                    onRemove={handleRemoveFile}
                  />
                </ConfigSection>

                <div className="h-2" />
              </div>
            </div>

            <SummaryBar
              price={computedPrice}
              quantity={quantity}
              unitPrice={unitPrice}
              breakdownRows={breakdownRows}
              canAdd={canAdd}
              status={status}
              validationHint={validationHint}
              onQuantityChange={handleQuantityChange}
            />
          </form>
        </div>
      </div>

      <StickyQuickAdd
        title={carModel.trim() || product.title}
        price={computedPrice}
        quantity={quantity}
        canAdd={canAdd}
        status={status}
        onAdd={continueToOrder}
        onDecrease={() => handleQuantityChange(quantity - 1)}
        onIncrease={() => handleQuantityChange(quantity + 1)}
        thumbnailSrc={product.image.src}
        thumbnailAlt={product.image.alt}
      />
    </div>
  );
}

function PosterVisualPreview({
  product,
  carModel,
  productType,
  size,
}: {
  product: PosterProductConfig;
  carModel: string;
  productType: PosterProductTypeValue;
  size: PosterSizeValue | "";
}) {
  const primaryBadgeLabel =
    productType === DIGITAL_PRODUCT_VALUE
      ? "Digitalni poster"
      : `Fizički · ${getShortSizeLabel(size || "20x30")} cm`;

  return (
    <div className="border-b border-ink-soft/8 px-6 py-8 xl:sticky xl:top-[57px] xl:flex xl:h-[calc(100vh-57px)] xl:flex-col xl:justify-center xl:border-b-0 xl:border-r xl:px-8 xl:py-10">
      <div className="mx-auto flex w-full max-w-[760px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-center xl:max-w-[860px] xl:gap-8">
        <div
          className={cn(
            "relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-ink-soft/15 bg-[linear-gradient(180deg,#ede5d8_0%,#d9cfc0_100%)]",
            "max-w-[420px] shadow-[0_48px_96px_-32px_rgb(38_70_83_/_0.28)] md:max-w-[470px] xl:max-w-[520px]",
          )}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgb(231_111_81_/_0.1)_0%,transparent_50%),repeating-linear-gradient(45deg,transparent,transparent_22px,rgb(38_70_83_/_0.03)_22px,rgb(38_70_83_/_0.03)_23px)]"
          />

          <span className="pointer-events-none absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[52px] tracking-[0.06em] text-ink-soft/[0.07]">
            {product.title.toUpperCase()}
          </span>

          <div className="absolute inset-[8%] z-[2] overflow-hidden rounded-[10px] border border-ink-soft/12 bg-[#fffdf8] shadow-[0_34px_72px_-36px_rgb(38_70_83_/_0.38)]">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              fill
              priority
              sizes="(min-width: 1280px) 520px, (min-width: 768px) 48vw, 88vw"
              className="object-contain p-4 md:p-5 xl:p-6"
            />
          </div>

          <div className="absolute bottom-11 left-1/2 z-[3] h-px w-8 -translate-x-1/2 bg-accent opacity-50" />
          <p
            className={cn(
              "absolute bottom-5 left-1/2 z-[3] -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] transition-colors",
              carModel ? "text-ink-soft/65" : "text-ink-soft/30",
            )}
          >
            {carModel || "Vaše vozilo"}
          </p>
        </div>

        <div className="w-full max-w-[280px] lg:max-w-[240px] xl:max-w-[260px]">
          <div className="flex flex-col items-start gap-2">
            <StatusBadge active>{primaryBadgeLabel}</StatusBadge>
          </div>

          <div className="mt-4 grid gap-2">
            {product.highlights.map((highlight) => (
              <article
                key={highlight.label}
                className="rounded-[16px] border border-ink-soft/8 bg-paper-cool p-3"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft/46">
                  {highlight.label}
                </p>
                <p className="mt-1.5 font-serif text-[13px] leading-[1.45] text-ink-soft/74">
                  {highlight.value}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({
  children,
  active = false,
}: {
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em]",
        active
          ? "border-accent/30 text-accent"
          : "border-ink-soft/15 text-ink-soft/46",
      )}
    >
      {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
      {children}
    </span>
  );
}

function ConfigSection({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3.5 border-b border-ink-soft/8 py-6">
      {label && (
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-soft/40">
          {label}
        </p>
      )}
      {children}
    </section>
  );
}

function TypeCard({
  active,
  icon,
  name,
  note,
  onClick,
}: {
  active: boolean;
  icon: ReactNode;
  name: string;
  note: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex cursor-pointer flex-col gap-1.5 rounded-[22px] border p-4 text-left",
        "transition-all duration-[280ms] [transition-timing-function:var(--ease-expo)]",
        active
          ? "border-accent/30 bg-accent/9 -translate-y-0.5"
          : "border-ink-soft/9 bg-paper-cool hover:border-ink-soft/16 hover:-translate-y-0.5",
      )}
    >
      <div
        className={cn(
          "mb-1 flex h-[30px] w-[30px] items-center justify-center rounded-lg border",
          "transition-all duration-[280ms]",
          active
            ? "border-accent/30 bg-accent/9 text-accent"
            : "border-ink-soft/12 bg-paper-warm text-ink-soft/46",
        )}
      >
        {icon}
      </div>
      <span className="font-serif text-[17px] leading-[1.1] text-ink-soft">
        {name}
      </span>
      <span className="text-[12px] leading-[1.55] text-ink-soft/46">{note}</span>
    </button>
  );
}

function OptionGroup<TValue extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  getOptionLabel,
}: {
  legend: string;
  name: string;
  options: readonly PosterProductOption<TValue>[];
  value: TValue | "";
  onChange: (value: TValue) => void;
  getOptionLabel?: (option: PosterProductOption<TValue>) => ReactNode;
}) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {getVisibleOptions(options).map((option) => {
          const isActive = value === option.value;

          return (
            <label key={option.value} className="block cursor-pointer">
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={isActive}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              <span
                className={cn(
                  "inline-flex items-center justify-center whitespace-nowrap rounded-full border px-3.5 py-2 font-serif text-[15px] leading-none",
                  "transition-all duration-[280ms] [transition-timing-function:var(--ease-expo)]",
                  isActive
                    ? "border-accent bg-accent text-paper-warm -translate-y-0.5 shadow-[0_12px_24px_-16px_rgb(231_111_81_/_0.5)]"
                    : "border-ink-soft/10 bg-paper-warm/88 text-ink-soft/46 hover:border-ink-soft/20 hover:text-ink-soft",
                )}
              >
                {getOptionLabel ? getOptionLabel(option) : option.label}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function DigitalInfoCard({
  market,
}: {
  market: PosterDigitalMarketValue;
}) {
  return (
    <div className="flex flex-col gap-2.5 rounded-[22px] border border-ink-soft/8 bg-paper-cool p-4">
      <DigitalInfoRow icon="✓">
        Isporuka na email za{" "}
        <strong className="font-medium text-ink-soft">
          {market === "worldwide" ? "worldwide tržište" : "Balkan tržište"}
        </strong>
      </DigitalInfoRow>
      <DigitalInfoRow icon="↓">Print-ready PDF + PNG 4K rezolucija</DigitalInfoRow>
      <DigitalInfoRow icon="∞">Neograničeno lično korišćenje</DigitalInfoRow>
    </div>
  );
}

function DigitalInfoRow({
  icon,
  children,
}: {
  icon: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5 font-serif text-[15px] leading-[1.5] text-ink-soft/74">
      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent/9 font-mono text-[10px] text-accent">
        {icon}
      </span>
      <span>{children}</span>
    </div>
  );
}

function UploadZone({
  inputId,
  files,
  onChange,
  onRemove,
}: {
  inputId: string;
  files: UploadPreview[];
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemove: (fileId: string) => void;
}) {
  return (
    <div className="space-y-4">
      {files.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {files.map((file) => (
            <div
              key={file.id}
              className="group relative h-14 w-14 overflow-hidden rounded-[10px] border border-ink-soft/12"
            >
              <img
                src={file.url}
                alt={file.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => onRemove(file.id)}
                className="absolute right-1 top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-black/72 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100"
                aria-label={`Ukloni ${file.name}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <label
        htmlFor={inputId}
        className={cn(
          "relative flex cursor-pointer flex-col items-center gap-1.5 overflow-hidden rounded-[22px] border border-dashed px-4 py-6 text-center",
          "transition-[border-color,background-color,transform] duration-[280ms] [transition-timing-function:var(--ease-expo)]",
          files.length > 0
            ? "border-accent/30 bg-accent/6 hover:bg-accent/9"
            : "border-ink-soft/16 bg-paper-cool hover:border-accent/30 hover:bg-accent/8 hover:-translate-y-0.5",
        )}
      >
        <UploadIcon />
        <span className="font-serif text-[17px] text-ink-soft">
          {files.length > 0
            ? "Dodaj još fotografija"
            : "Klikni da izabereš fotografije"}
        </span>
        <span className="text-[12px] text-ink-soft/46">JPG, PNG · min. 2000 px</span>
        <input
          id={inputId}
          name="poster_uploads"
          type="file"
          multiple
          accept="image/*"
          className="sr-only"
          onChange={onChange}
        />
      </label>

      {files.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {files.map((file) => (
            <span
              key={`${file.id}-pill`}
              className="rounded-full border border-ink-soft/10 bg-paper-deep px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-soft/52"
            >
              {file.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function SummaryBar({
  price,
  quantity,
  unitPrice,
  breakdownRows,
  canAdd,
  status,
  validationHint,
  onQuantityChange,
}: {
  price: PosterMoney;
  quantity: number;
  unitPrice: PosterMoney;
  breakdownRows: readonly { label: string; value?: string }[];
  canAdd: boolean;
  status: "idle" | "opening";
  validationHint: string;
  onQuantityChange: (quantity: number) => void;
}) {
  return (
    <div className="sticky bottom-0 z-20 border-t border-ink-soft/8 bg-paper-warm/97 px-6 py-5 shadow-[0_-1px_0_rgb(38_70_83_/_0.08)] backdrop-blur-sm md:px-8">
      {breakdownRows.length > 0 && (
        <div className="mb-3.5 flex flex-col gap-1.5">
          {breakdownRows.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft/46"
            >
              <span>{row.label}</span>
              {row.value && <span className="text-ink-soft/72">{row.value}</span>}
            </div>
          ))}
        </div>
      )}

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/40">
            Ukupno · {quantity} kom.
          </p>
          <p className="mt-2 font-serif text-[32px] leading-none text-ink-soft">
            {formatPosterMoney(price)}
          </p>
          {quantity > 1 && (
            <p className="mt-2 font-serif text-[13px] leading-[1.5] text-ink-soft/54">
              Jedinična cena: {formatPosterMoney(unitPrice)}
            </p>
          )}
        </div>

        <QuantitySelector
          quantity={quantity}
          onDecrease={() => onQuantityChange(quantity - 1)}
          onIncrease={() => onQuantityChange(quantity + 1)}
        />
      </div>

      <div className="mt-3.5">
        <button
          type="submit"
          disabled={!canAdd}
          className={cn(
            "inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full",
            "font-mono text-[11px] uppercase tracking-[0.2em]",
            "transition-all duration-[280ms] [transition-timing-function:var(--ease-expo)]",
            status === "opening"
              ? "bg-accent text-paper-warm"
              : "bg-ink-soft text-paper-warm hover:bg-accent hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-20px_rgb(231_111_81_/_0.5)]",
            "disabled:cursor-not-allowed disabled:opacity-35 disabled:translate-y-0 disabled:shadow-none",
          )}
        >
          {status === "opening" ? (
            <>
              <SuccessIcon />
              Otvaram porudžbinu
            </>
          ) : (
            <>
              Nastavi na porudžbinu
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>

        {!canAdd && validationHint && (
          <p className="mt-3 text-center font-serif text-[14px] text-ink-soft/54">
            {validationHint}
          </p>
        )}
      </div>
    </div>
  );
}

function QuantitySelector({
  quantity,
  onDecrease,
  onIncrease,
}: {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <div className="flex items-center overflow-hidden rounded-full border border-ink-soft/15 bg-paper-cool">
      <button
        type="button"
        onClick={onDecrease}
        className="inline-flex h-10 w-10 items-center justify-center text-[20px] text-ink-soft/74 transition-colors hover:text-accent"
        aria-label="Smanji količinu"
      >
        −
      </button>
      <div
        aria-live="polite"
        aria-label={`Količina ${quantity}`}
        className="flex h-10 min-w-10 items-center justify-center border-x border-ink-soft/12 px-3 font-serif text-[17px] text-ink-soft"
      >
        {quantity}
      </div>
      <button
        type="button"
        onClick={onIncrease}
        className="inline-flex h-10 w-10 items-center justify-center text-[20px] text-ink-soft/74 transition-colors hover:text-accent"
        aria-label="Povećaj količinu"
      >
        +
      </button>
    </div>
  );
}

function ScreenIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect
        x="1"
        y="3"
        width="14"
        height="10"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M5 13L6.5 15H9.5L11 13"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FrameIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="14"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="3"
        y="3"
        width="10"
        height="10"
        rx="1"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.4"
      />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className="text-ink-soft/46"
    >
      <path
        d="M11 15V7M11 7L7.5 10.5M11 7L14.5 10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="2"
        y="2"
        width="18"
        height="18"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.25"
      />
    </svg>
  );
}

function SuccessIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M2 7L5.5 10.5L12 3.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/46">
        {label}
      </label>
      {children}
    </div>
  );
}

function getVisibleOptions<TValue extends string>(
  options: readonly PosterProductOption<TValue>[],
) {
  return options.filter(
    (option) => option.hidden !== true && option.enabled !== false,
  );
}

function resolveDigitalMarket(): PosterDigitalMarketValue {
  if (typeof window === "undefined") return DEFAULT_DIGITAL_MARKET;

  const browserLocales = [
    navigator.language,
    ...(navigator.languages ?? []),
  ].filter(Boolean);
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const hasBalkanLocale = browserLocales.some((locale) => {
    const normalized = locale.toLowerCase();
    return BALKAN_LOCALE_PREFIXES.some((prefix) => normalized.startsWith(prefix));
  });

  if (hasBalkanLocale) return "balkan";
  if (timeZone && BALKAN_TIME_ZONES.has(timeZone)) return "balkan";
  return "worldwide";
}

function getComputedPrice({
  productType,
  frameType,
  size,
  quantity,
  digitalMarket,
}: {
  productType: PosterProductTypeValue;
  frameType: PosterMaterialValue | "";
  size: PosterSizeValue | "";
  quantity: number;
  digitalMarket: PosterDigitalMarketValue;
}): PosterMoney {
  if (productType === DIGITAL_PRODUCT_VALUE) {
    const digitalUnitPrice = POSTER_DIGITAL_PRICES[digitalMarket];
    return {
      amount: digitalUnitPrice.amount * quantity,
      currency: digitalUnitPrice.currency,
    };
  }

  const selectedMaterial =
    frameType && POSTER_PHYSICAL_PRICE_MATRIX[frameType]
      ? frameType
      : "vinyl";
  const selectedSize =
    size && POSTER_PHYSICAL_PRICE_MATRIX[selectedMaterial].prices[size] !== undefined
      ? size
      : "20x30";
  const unitAmount =
    POSTER_PHYSICAL_PRICE_MATRIX[selectedMaterial].prices[selectedSize] ?? 0;

  return {
    amount: unitAmount * quantity,
    currency: "RSD",
  };
}

function getPriceContextLabel({
  productType,
  digitalMarket,
  frameType,
  size,
}: {
  productType: PosterProductTypeValue;
  digitalMarket: PosterDigitalMarketValue;
  frameType: PosterMaterialValue | "";
  size: PosterSizeValue | "";
}) {
  if (productType === DIGITAL_PRODUCT_VALUE) {
    return digitalMarket === "worldwide"
      ? "Digitalni poster · Worldwide"
      : "Digitalni poster · Balkan";
  }

  const materialLabel = getMaterialLabel(frameType || "vinyl");
  const sizeLabel = getSizeLabel(size || "20x30");
  return `${materialLabel} · ${sizeLabel}`;
}

function getSummaryBreakdownRows({
  productType,
  digitalMarket,
  frameType,
  size,
  unitPrice,
}: {
  productType: PosterProductTypeValue;
  digitalMarket: PosterDigitalMarketValue;
  frameType: PosterMaterialValue | "";
  size: PosterSizeValue | "";
  unitPrice: PosterMoney;
}) {
  if (productType === DIGITAL_PRODUCT_VALUE) {
    return [
      {
        label:
          digitalMarket === "worldwide" ? "Worldwide isporuka" : "Balkan isporuka",
        value: formatPosterMoney(unitPrice),
      },
    ] as const;
  }

  return [
    { label: getMaterialLabel(frameType || "vinyl") },
    {
      label: `Dimenzija ${getShortSizeLabel(size || "20x30")} cm`,
      value: formatPosterMoney(unitPrice),
    },
  ] as const;
}

function getValidationHint({
  carModel,
  productType,
  frameType,
  size,
}: {
  carModel: string;
  productType: PosterProductTypeValue;
  frameType: PosterMaterialValue | "";
  size: PosterSizeValue | "";
}) {
  if (!carModel.trim()) {
    return "Upiši naziv automobila";
  }

  if (productType === PHYSICAL_PRODUCT_VALUE && !frameType) {
    return "Izaberi materijal";
  }

  if (productType === PHYSICAL_PRODUCT_VALUE && !size) {
    return "Izaberi dimenziju";
  }

  return "";
}

function getMaterialLabel(value: PosterMaterialValue) {
  const labelByValue: Record<PosterMaterialValue, string> = {
    vinyl: "Vinil",
    "vinyl-framed": "Vinil sa ramom",
    "shallow-frame": "Plitki ram",
    "deep-frame": "Duboki ram",
  };

  return labelByValue[value];
}

function getSizeLabel(value: PosterSizeValue) {
  const labelByValue: Record<PosterSizeValue, string> = {
    "20x30": "20 × 30 cm",
    "30x45": "30 × 45 cm",
    "40x60": "40 × 60 cm",
    "50x75": "50 × 75 cm",
    "60x90": "60 × 90 cm",
  };

  return labelByValue[value];
}

function getShortSizeLabel(value: PosterSizeValue) {
  const labelByValue: Record<PosterSizeValue, string> = {
    "20x30": "20×30",
    "30x45": "30×45",
    "40x60": "40×60",
    "50x75": "50×75",
    "60x90": "60×90",
  };

  return labelByValue[value];
}

function formatPosterMoney(money: PosterMoney) {
  if (money.currency === "USD") {
    return `$${money.amount.toLocaleString("en-US")}`;
  }

  return `${money.amount.toLocaleString("sr-RS")} RSD`;
}
