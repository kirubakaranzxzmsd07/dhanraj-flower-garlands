// "export" builds a plain static site into the out/ folder, so it can be hosted anywhere.
// trailingSlash makes pages like out/admin/index.html, which every host can serve.
const nextConfig = { output: 'export', trailingSlash: true }

export default nextConfig
