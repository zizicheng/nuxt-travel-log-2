import { z } from "zod";

const EnvSchema = z.object({
  TURSO_DATABASE_URL: z.string().min(1, "TURSO_DATABASE_URL is required"),
  TURSO_AUTH_TOKEN: z.string().min(1, "TURSO_AUTH_TOKEN is required"),

  NUXT_S3_REGION: z.string().min(1, "NUXT_S3_REGION is required"),
  NUXT_S3_BUCKET: z.string().min(1, "NUXT_S3_BUCKET is required"),
  NUXT_S3_ENDPOINT: z.string().min(1, "NUXT_S3_ENDPOINT is required"),
  NUXT_S3_ACCESS_KEY: z.string().min(1, "NUXT_S3_ACCESS_KEY is required"),
  NUXT_S3_ACCESS_SECRET: z.string().min(1, "NUXT_S3_ACCESS_SECRET is required"),
  NUXT_PUBLIC_S3_BUCKET_URL: z.string().min(1, "NUXT_PUBLIC_S3_BUCKET_URL is required"),

  BETTER_AUTH_SECRET: z.string().min(1, "BETTER_AUTH_SECRET is required"),
  BETTER_AUTH_URL: z.string().min(1, "BETTER_AUTH_URL is required"),

  GITHUB_CLIENT_ID: z.string().min(1, "GITHUB_CLIENT_ID is required"),
  GITHUB_CLIENT_SECRET: z.string().min(1, "GITHUB_CLIENT_SECRET is required"),
});

export default defineNitroPlugin(() => {
  // eslint-disable-next-line node/no-process-env
  const result = EnvSchema.safeParse(process.env);
  if (!result.success) {
    const fieldErrors = result.error.issues.map(
      issue => `${issue.path.join(".")}: ${issue.message}`,
    );

    console.error("❌ Invalid environment variables:\n", fieldErrors.join("\n"));
    throw new Error("Missing or invalid environment variables.");
  }
});
