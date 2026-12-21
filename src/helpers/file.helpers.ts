import { ACCEPTED_FILE_TYPES } from "@/constants";

export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

export const isAcceptedFileType = (file: File): boolean =>
  (ACCEPTED_FILE_TYPES as readonly string[]).includes(file.type);

/** Same file picked twice (same name, size and last-modified time). */
export const isSameFile = (a: File, b: File): boolean =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;
