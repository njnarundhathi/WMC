/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
      { protocol: 'https', hostname: 'd112y698adiu2z.cloudfront.net' },
      { protocol: 'https', hostname: 'idronline.org' },
      { protocol: 'https', hostname: 'www.indianspeakerbureau.com' },
      { protocol: 'https', hostname: 'www.fablabs.io' },
      { protocol: 'https', hostname: 'blogger.googleusercontent.com' },
    ],
  },
}

module.exports = nextConfig
