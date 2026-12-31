/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages that only exist in v0 keep their old URLs working.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: false },
      { source: "/projects", destination: "/#projects", permanent: false },
      {
        source: "/projects/:slug",
        destination: "/v0/projects/:slug",
        permanent: false,
      },
      { source: "/log", destination: "/v0/log", permanent: false },
      { source: "/log/:slug", destination: "/v0/log/:slug", permanent: false },
    ];
  },
};

export default nextConfig;
