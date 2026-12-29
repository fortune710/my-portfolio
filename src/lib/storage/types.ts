export interface UploadResult {
  key: string;
  url: string;
  contentType: string;
  size: number;
}

export interface PresignedUpload {
  key: string;
  uploadUrl: string;
  publicUrl: string;
  headers: Record<string, string>;
  expiresIn: number;
}

export interface ObjectStorage {
  isConfigured(): boolean;
  uploadObject(
    key: string,
    body: Buffer | Uint8Array,
    contentType: string,
  ): Promise<UploadResult>;
  createPresignedUpload(
    key: string,
    contentType: string,
    expiresInSeconds?: number,
  ): Promise<PresignedUpload>;
  getPublicUrl(key: string): string;
  objectExists(key: string): Promise<boolean>;
}
