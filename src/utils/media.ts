const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SOURCE_BYTES = 5 * 1024 * 1024; // 5 MB source guard

export interface ImageUploadResult {
  ok: boolean;
  dataUrl?: string;
  error?: string;
}

/**
 * Validates and compresses an uploaded image into a compact WebP/JPEG data URL
 * so it persists cleanly within browser localStorage limits without exceeding quotas.
 */
export async function processImageUpload(
  file: File,
  maxDimension = 1200,
  quality = 0.82
): Promise<ImageUploadResult> {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      ok: false,
      error: 'Please choose a JPG, PNG, or WebP image file.',
    };
  }

  if (file.size > MAX_SOURCE_BYTES) {
    return {
      ok: false,
      error: 'Image file must be 5 MB or smaller.',
    };
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () =>
      resolve({ ok: false, error: 'Could not read the selected image file.' });

    reader.onload = () => {
      const img = new Image();
      img.onerror = () =>
        resolve({ ok: false, error: 'Selected file is not a valid image.' });

      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ ok: false, error: 'Browser image processing is unavailable.' });
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const mime = file.type === 'image/png' ? 'image/webp' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(mime, quality);
        resolve({ ok: true, dataUrl });
      };

      img.src = String(reader.result);
    };

    reader.readAsDataURL(file);
  });
}
