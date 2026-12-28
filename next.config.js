/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  // The old pages now go to the matching part of the home page.
  async redirects() {
    const old = {
      "/about": "/#about", "/skills": "/#skills", "/contact": "/#contact", "/hireme": "/#contact",
      "/portfolio/:path*": "/#projects", "/schoolmanagementsystem/:path*": "/#projects",
      "/signupsigninpages/:path*": "/#projects", "/navbars/:path*": "/#projects", "/dropdown/:path*": "/#projects",
    };
    return Object.entries(old).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};
