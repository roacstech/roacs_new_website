import {
  DeleteObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

declare global {
  var __roacsS3Client: S3Client | undefined;
}

export function isS3Configured(): boolean {
  return Boolean(
    process.env.AWS_REGION &&
      process.env.AWS_ACCESS_KEY_ID &&
      process.env.AWS_SECRET_ACCESS_KEY &&
      process.env.AWS_S3_BUCKET
  );
}

export function getS3Bucket(): string {
  const bucket = process.env.AWS_S3_BUCKET;
  if (!bucket) {
    throw new Error("AWS_S3_BUCKET is not set in .env");
  }
  return bucket;
}

export function getS3Client(): S3Client {
  if (global.__roacsS3Client) {
    return global.__roacsS3Client;
  }

  const region = process.env.AWS_REGION;
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

  if (!region || !accessKeyId || !secretAccessKey) {
    throw new Error(
      "AWS_REGION, AWS_ACCESS_KEY_ID, or AWS_SECRET_ACCESS_KEY is missing in .env"
    );
  }

  const client = new S3Client({
    region,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });

  if (process.env.NODE_ENV !== "production") {
    global.__roacsS3Client = client;
  }

  return client;
}

/**
 * Turns an S3 object key (e.g. "blogs/01-applied-ai.webp") into a public URL.
 * Uses AWS_S3_PUBLIC_URL (CloudFront/CDN) if set, otherwise the standard S3 URL.
 */
export function getS3PublicUrl(key: string | null | undefined): string {
  if (!key) return "";
  if (key.startsWith("http://") || key.startsWith("https://")) return key;
  if (key.startsWith("/")) return key;

  const cleanKey = key.replace(/^\/+/, "");
  const publicBase = process.env.AWS_S3_PUBLIC_URL?.replace(/\/+$/, "");
  if (publicBase) {
    return `${publicBase}/${cleanKey}`;
  }

  const bucket = process.env.AWS_S3_BUCKET;
  const region = process.env.AWS_REGION;
  if (!bucket || !region) {
    return `/${cleanKey}`;
  }

  return `https://${bucket}.s3.${region}.amazonaws.com/${cleanKey}`;
}

export async function uploadBufferToS3(params: {
  key: string;
  body: Buffer | Uint8Array;
  contentType: string;
  cacheControl?: string;
}): Promise<{ key: string; url: string }> {
  const client = getS3Client();
  const bucket = getS3Bucket();
  const cleanKey = params.key.replace(/^\/+/, "");

  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: cleanKey,
      Body: params.body,
      ContentType: params.contentType,
      CacheControl: params.cacheControl ?? "public, max-age=31536000, immutable",
    })
  );

  return { key: cleanKey, url: getS3PublicUrl(cleanKey) };
}

export async function createPresignedUploadUrl(params: {
  key: string;
  contentType: string;
  expiresInSeconds?: number;
}): Promise<{ uploadUrl: string; key: string; publicUrl: string }> {
  const client = getS3Client();
  const bucket = getS3Bucket();
  const cleanKey = params.key.replace(/^\/+/, "");

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: cleanKey,
    ContentType: params.contentType,
  });

  const uploadUrl = await getSignedUrl(client, command, {
    expiresIn: params.expiresInSeconds ?? 300,
  });

  return {
    uploadUrl,
    key: cleanKey,
    publicUrl: getS3PublicUrl(cleanKey),
  };
}

export async function deleteFromS3(key: string): Promise<void> {
  const client = getS3Client();
  const bucket = getS3Bucket();
  const cleanKey = key.replace(/^\/+/, "");

  await client.send(
    new DeleteObjectCommand({
      Bucket: bucket,
      Key: cleanKey,
    })
  );
}

export async function checkS3Connection(): Promise<{
  ok: true;
  bucket: string;
  region: string;
}> {
  const client = getS3Client();
  const bucket = getS3Bucket();
  await client.send(new HeadBucketCommand({ Bucket: bucket }));
  return { ok: true, bucket, region: process.env.AWS_REGION! };
}
