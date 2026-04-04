//utils/uploader.ts
import ImageKit from "imagekit";

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
});

const allowedImageTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/jpg",
  "image/gif",
  "image/svg+xml",
  "image/bmp",
  "image/tiff",
  "image/x-icon",
  "image/vnd.microsoft.icon",
  "image/heif",
  "image/heic",
];

// Detect base64 image
function isBase64Image(data: any) {
  return typeof data === "string" && data.startsWith("data:image");
}

// Convert base64 → buffer
function base64ToBuffer(base64: string) {
  const base64Part = base64.split(";base64,").pop();
  return Buffer.from(base64Part!, "base64");
}



export async function deleteImage(previousFileId: string) {
  try {
    if (!previousFileId) return;

    await imagekit.deleteFile(previousFileId);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Image delete failed:", message);
    // We swallow the error so that the rest of the flow (like uploads) can succeed even if the old image is missing
  }
}



export async function uploadImage(
  file: File | string,
  previousFileId?: string | null
): Promise<{ url: string; fileId: string }> {
  try {
    if (!file) throw new Error("File missing");

    let buffer: Buffer;
    let fileName: string;

    // Check if it's an empty File object
    if (file instanceof File && file.size === 0) {
        throw new Error("File is empty (size 0)");
    }

    // ------------------------------------------
    // 🟢 CASE 1: BASE64 IMAGE STRING
    // ------------------------------------------
    if (typeof file === "string" && isBase64Image(file)) {
      buffer = base64ToBuffer(file);

      // detect extension (jpg/png/webp/etc)
      const ext = file.substring(file.indexOf("/") + 1, file.indexOf(";"));
      fileName = `${Date.now()}.${ext}`;
    }

    // ------------------------------------------
    // 🟢 CASE 2: REGULAR FILE UPLOAD
    // ------------------------------------------
    else {
      const f = file as unknown as File;
      const mimeType = f.type?.toLowerCase();

      // Some tools send empty mime type or application/octet-stream for binary data
      const isUnknownType = !mimeType || mimeType === "application/octet-stream";
      
      let isAllowed = allowedImageTypes.includes(mimeType);

      // fallback to extension check if mime type is unknown
      if (!isAllowed && isUnknownType && f.name) {
        const ext = f.name.split('.').pop()?.toLowerCase();
        const allowedExts = ["jpg", "jpeg", "png", "webp", "gif", "svg", "bmp", "ico", "heif", "heic"];
        if (ext && allowedExts.includes(ext)) {
          isAllowed = true;
        }
      }

      if (!isAllowed) {
        console.error(`Invalid image type attempted: "${mimeType}" for file: "${f.name}"`);
        throw new Error(`Invalid image type: ${mimeType || "unknown"}. Allowed: jpg, png, webp, etc.`);
      }

      const bytes = await f.arrayBuffer();
      buffer = Buffer.from(bytes);

      fileName = `${Date.now()}-${f.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    }

    // ------------------------------------------
    // DELETE PREVIOUS IMAGE IF EXISTS
    // ------------------------------------------
    if (previousFileId) {
      await deleteImage(previousFileId);
    }

    // ------------------------------------------
    // UPLOAD TO IMAGEKIT
    // ------------------------------------------
    const uploaded = await imagekit.upload({
      file: buffer,
      fileName,
      folder: "/tastico/profile",
    });

    return {
      url: uploaded.url,
      fileId: uploaded.fileId,
    };
  } catch (err: any) {
    console.error("IMAGE_UPLOAD_ERROR:", err);
    throw new Error(err.message || "Upload failed");
  }
}

