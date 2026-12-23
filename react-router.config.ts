import type { Config } from "@react-router/dev/config";

export default {
  // Няма сървър: всяка страница става готов HTML в build/client.
  ssr: false,
  prerender: ({ getStaticPaths }) => getStaticPaths(),
} satisfies Config;
