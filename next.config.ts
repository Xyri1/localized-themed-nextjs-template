import type { NextConfig } from "next";
import { withBotId } from 'botid/next/config';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: [
        'portalyze.ai',
        'www.portalyze.ai',
        'portalyze.vercel.app',
      ],
    },
  }
};

export default withBotId(withNextIntl(nextConfig));
