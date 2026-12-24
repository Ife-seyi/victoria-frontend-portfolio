import type { Config } from "@react-router/dev/config";
import { slugs } from "./app/data/slugs";
export default {
  ssr: false,
  prerender: ["/", ...slugs.map((s) => `/work/${s}`)],
} satisfies Config;
