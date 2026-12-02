import { S3Client } from "@aws-sdk/client-s3";

const config = useRuntimeConfig();

export default function createS3Client() {
  return new S3Client({
    region: config.s3Region,
    endpoint: config.s3Endpoint,
    forcePathStyle: config.s3Endpoint.includes("localhost"),
    credentials: {
      accessKeyId: config.s3AccessKey,
      secretAccessKey: config.s3AccessSecret,
    },
  });
}
