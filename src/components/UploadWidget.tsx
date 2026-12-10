import { ALLOWED_TYPES, CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET, MAX_FILE_SIZE } from "@/constants";
import { Button } from "@/components/ui/button";
import { UploadWidgetProps, UploadWidgetValue } from "@/types";
import { UploadCloud } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function UploadWidget({ value = null, onChange, disabled = false }: UploadWidgetProps) {
  const widgetRef = useRef<CloudinaryWidget | null>(null);
  const onChangeRef = useRef(onChange);
  const [preview, setPreview] = useState<UploadWidgetValue | null>(value);
  //   const [deleteToken, setDeleteToken] = useState<string | null>(null);
  //   const [isRemoving, setIsRemoving] = useState(false);

  // Sync external value → internal preview
  useEffect(() => {
    setPreview(value);
    // if (!value) {
    //   setDeleteToken(null);
    // }
  }, [value]);

  // Always keep latest onChange
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let intervalId: number | undefined;

    const initializeWidget = () => {
      if (!window.cloudinary || widgetRef.current) return false;

      widgetRef.current = window.cloudinary.createUploadWidget(
        {
          cloudName: CLOUDINARY_CLOUD_NAME,
          uploadPreset: CLOUDINARY_UPLOAD_PRESET,
          multiple: false,
          maxFileSize: MAX_FILE_SIZE,
          clientAllowedFormats: ALLOWED_TYPES,
        },
        (err, result) => {
          if (!err && result.event === "success") {
            const payload: UploadWidgetValue = {
              url: result.info.secure_url,
              publicId: result.info.public_id,
            };
            setPreview(payload);

            // setDeleteToken(result.info.delete_token ?? null);
            onChangeRef.current?.(payload);
          }
        },
      );
      return true;
    };

    if (!initializeWidget()) {
      intervalId = window.setInterval(() => {
        if (initializeWidget()) {
          window.clearInterval(intervalId);
        }
      }, 500);
    }

    return () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
      widgetRef.current?.destroy();
      widgetRef.current = null;
    };
  }, []);

  const openWidget = () => {
    if (!disabled) {
      widgetRef.current?.open();
    }
  };
  //   const removeFromCloudinary = () => {};

  return (
    <div className="space-y-2">
      {preview ? (
        <div className="upload-preview">
          <img src={preview.url} alt="uploaded file" width={600} height={300} />
          <Button type="button" variant="outline" size="sm" onClick={openWidget} disabled={disabled}>
            Replace banner
          </Button>
        </div>
      ) : (
        <div
          className="upload-dropzone"
          role="button"
          tabIndex={0}
          onClick={openWidget}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              openWidget();
            }
          }}
        >
          <div className="upload-prompt">
            <UploadCloud className="icon" />
            <div>
              <p>Click to upload bannar</p>
              <p>PNG, JPEG up to 3MB</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UploadWidget;
