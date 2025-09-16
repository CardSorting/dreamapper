import type { Config } from 'drizzle-kit'

export default {
  schema: './db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: "postgresql://newone:tl5kc9yoGqpxu6@108.175.14.173:5432/dreamapps_",
  },
} satisfies Config
