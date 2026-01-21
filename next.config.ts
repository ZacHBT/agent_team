import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // 如果部署到 https://<user>.github.io/<repo>/，請取消註解並填入 repo 名稱
  // basePath: '/repo-name',
};

export default nextConfig;
