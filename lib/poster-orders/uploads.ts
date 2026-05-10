import type {
  PosterOrderUploadPayload,
  PosterOrderUploadReference,
} from "@/lib/poster-orders/types";

const DEFAULT_MAX_UPLOADS = 8;
const DEFAULT_MAX_UPLOAD_MB = 15;

const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

const ALLOWED_UPLOAD_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"];

export interface PosterUploadConfig {
  storageProvider: "metadata_only";
  maxFiles: number;
  maxBytes: number;
}

export function getPosterUploadConfig(): PosterUploadConfig {
  return {
    storageProvider: "metadata_only",
    maxFiles: readPositiveIntegerEnv(
      process.env.POSTER_UPLOAD_MAX_FILES,
      DEFAULT_MAX_UPLOADS,
    ),
    maxBytes:
      readPositiveIntegerEnv(
        process.env.POSTER_UPLOAD_MAX_FILE_MB,
        DEFAULT_MAX_UPLOAD_MB,
      ) *
      1024 *
      1024,
  };
}

export function normalizePosterUploads(
  uploads: unknown,
  config = getPosterUploadConfig(),
) {
  const errors: string[] = [];

  if (uploads === undefined || uploads === null) {
    return { errors, references: [] as PosterOrderUploadReference[] };
  }

  if (!Array.isArray(uploads)) {
    return {
      errors: ["Photo references were not sent in a valid format."],
      references: [] as PosterOrderUploadReference[],
    };
  }

  if (uploads.length > config.maxFiles) {
    errors.push(`You can add up to ${config.maxFiles} photo references.`);
  }

  const references: PosterOrderUploadReference[] = [];

  uploads.slice(0, config.maxFiles).forEach((upload, index) => {
    const reference = normalizeUpload(upload, index, config, errors);
    if (reference) references.push(reference);
  });

  return { errors, references };
}

function normalizeUpload(
  upload: unknown,
  index: number,
  config: PosterUploadConfig,
  errors: string[],
) {
  if (!isUploadPayload(upload)) {
    errors.push(`Photo ${index + 1} has invalid metadata.`);
    return null;
  }

  const name = upload.name.trim();
  const type =
    typeof upload.type === "string" ? upload.type.trim().toLowerCase() : "";
  const size = upload.size;

  if (!name) {
    errors.push(`Photo ${index + 1} is missing a file name.`);
    return null;
  }

  if (name.length > 180) {
    errors.push(`Photo ${index + 1} file name is too long.`);
  }

  if (!Number.isFinite(size) || size <= 0) {
    errors.push(`Photo ${index + 1} has an invalid file size.`);
  } else if (size > config.maxBytes) {
    errors.push(
      `Photo ${index + 1} is larger than ${Math.round(
        config.maxBytes / 1024 / 1024,
      )} MB.`,
    );
  }

  if (!isAllowedUploadType({ name, type })) {
    errors.push(
      `Photo ${index + 1} must be a JPG, PNG, WEBP, HEIC or HEIF file.`,
    );
  }

  return {
    name,
    size,
    type: type || "application/octet-stream",
    url: null,
    storageProvider: config.storageProvider,
    storageStatus: "metadata_only",
  } satisfies PosterOrderUploadReference;
}

function isUploadPayload(
  upload: unknown,
): upload is Required<Pick<PosterOrderUploadPayload, "name" | "size">> &
  PosterOrderUploadPayload {
  return (
    typeof upload === "object" &&
    upload !== null &&
    "name" in upload &&
    typeof upload.name === "string" &&
    "size" in upload &&
    typeof upload.size === "number"
  );
}

function isAllowedUploadType({ name, type }: { name: string; type: string }) {
  if (type && ALLOWED_UPLOAD_MIME_TYPES.has(type)) return true;

  const normalizedName = name.toLowerCase();
  return ALLOWED_UPLOAD_EXTENSIONS.some((extension) =>
    normalizedName.endsWith(extension),
  );
}

function readPositiveIntegerEnv(value: string | undefined, fallback: number) {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
