/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    // Past event pages point back to the calendar.
    return [{ source: '/christmas-banquet', destination: '/events', permanent: false }];
  },
};

export default nextConfig;
