import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { FileText, ImageIcon, UploadCloud, X } from "lucide-react";
import { ACCEPTED_FILE_EXTENSIONS } from "@/constants";
import { formatFileSize, isSameFile } from "@/helpers";
import { cn } from "@/lib/utils";

export type FileInputProps = {
  name: string;
  value: File[];
  onChange: (files: File[]) => void;
  onBlur?: () => void;
  hint?: string;
  error?: boolean;
  disabled?: boolean;
};

/** Click-or-drop uploader that keeps adding to the selection, with a removable file list. */
export const FileInput = ({ name, value, onChange, onBlur, hint, error = false, disabled = false }: FileInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const addFiles = (incoming: File[]) => {
    const next = [...value];
    for (const file of incoming) {
      if (!next.some((existing) => isSameFile(existing, file))) next.push(file);
    }
    onChange(next);
    onBlur?.();
  };

  const handleSelect = (event: ChangeEvent<HTMLInputElement>) => {
    addFiles(Array.from(event.target.files ?? []));
    event.target.value = ""; // allows picking the same file again after removing it
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    if (!disabled) addFiles(Array.from(event.dataTransfer.files));
  };

  const removeFile = (index: number) => {
    onChange(value.filter((_, fileIndex) => fileIndex !== index));
    onBlur?.();
  };

  return (
    <div aria-invalid={error} className="space-y-3">
      <label
        htmlFor={name}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed bg-white px-4 py-8 text-center transition-all hover:border-brand hover:bg-brand-soft/60",
          dragging ? "border-brand bg-brand-soft" : error ? "border-red-400" : "border-gray-300",
          disabled && "pointer-events-none opacity-60",
        )}
      >
        <UploadCloud className="h-7 w-7 text-brand" />
        <span className="text-sm font-semibold text-gray-800">Click to upload or drag and drop</span>
        {hint && <span className="text-xs text-gray-500">{hint}</span>}
        <input
          ref={inputRef}
          id={name}
          name={name}
          type="file"
          multiple
          accept={ACCEPTED_FILE_EXTENSIONS}
          onChange={handleSelect}
          disabled={disabled}
          className="sr-only"
        />
      </label>

      {value.length > 0 && (
        <ul className="space-y-2">
          {value.map((file, index) => {
            const Icon = file.type === "application/pdf" ? FileText : ImageIcon;
            return (
              <li
                key={`${file.name}-${file.size}-${file.lastModified}`}
                className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2"
              >
                <Icon className="h-4 w-4 shrink-0 text-brand" />
                <span className="min-w-0 flex-1 truncate text-sm text-gray-800">{file.name}</span>
                <span className="shrink-0 text-xs text-gray-500">{formatFileSize(file.size)}</span>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label={`Remove ${file.name}`}
                  className="cursor-pointer rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
