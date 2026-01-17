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
  } catch (error: any) {
    throw new Error(error.message || "Image delete failed");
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
      const f = file as File;

      if (!allowedImageTypes.includes(f.type)) {
        throw new Error("Invalid image type");
      }

      const bytes = await f.arrayBuffer();
      buffer = Buffer.from(bytes);

      fileName = `${Date.now()}-${f.name}`;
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

