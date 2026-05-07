const { SitemapStream, streamToPromise } = require("sitemap");
const { createWriteStream } = require("fs");
const path = require("path");

const sitemapPath = path.join(__dirname, "public", "sitemap.xml");
const smStream = new SitemapStream({
  hostname: "https://www.kainiuinvestmentsltd.com",
});
const writeStream = createWriteStream(sitemapPath);

// Pipe the SitemapStream to the write stream
smStream.pipe(writeStream);

const links = [
  {
    url: "/",
    changefreq: "daily",
    priority: 1.0,
    lastmod: new Date().toISOString().split("T")[0], // Today's date
  },
  {
    url: "/gallery",
    changefreq: "weekly",
    priority: 0.8,
    lastmod: new Date().toISOString().split("T")[0],
  },
  {
    url: "/about",
    changefreq: "monthly",
    priority: 0.7,
    lastmod: new Date().toISOString().split("T")[0],
  },
  {
    url: "/contact",
    changefreq: "monthly",
    priority: 0.6,
    lastmod: new Date().toISOString().split("T")[0],
  },
  {
    url: "/services",
    changefreq: "monthly",
    priority: 0.8,
    lastmod: new Date().toISOString().split("T")[0],
  },
  {
    url: "/products",
    changefreq: "weekly",
    priority: 0.8,
    lastmod: new Date().toISOString().split("T")[0],
  },
  {
    url: "/product-detail",
    changefreq: "monthly",
    priority: 0.5,
    lastmod: new Date().toISOString().split("T")[0],
  },
  {
    url: "/blog",
    changefreq: "weekly",
    priority: 0.7,
    lastmod: new Date().toISOString().split("T")[0],
  },
  {
    url: "/privacy-policy",
    changefreq: "yearly",
    priority: 0.3,
    lastmod: new Date().toISOString().split("T")[0],
  },
  {
    url: "/terms-of-service",
    changefreq: "yearly",
    priority: 0.3,
    lastmod: new Date().toISOString().split("T")[0],
  },
];

// Write links to the sitemap stream
links.forEach((link) => smStream.write(link));

// End the stream and then wait for streamToPromise
smStream.end();

// Wait for sitemap generation to complete
streamToPromise(smStream)
  .then(() => {
    console.log("Sitemap generated successfully!");
    console.log(`Sitemap saved to: ${sitemapPath}`);
    console.log(`Total URLs: ${links.length}`);
  })
  .catch((err) => {
    console.error("Sitemap generation failed:", err);
  });

// Optional: Create a sitemap index if you have multiple sitemaps
const generateSitemapIndex = () => {
  const sitemapIndexPath = path.join(__dirname, "public", "sitemap_index.xml");
  const indexStream = new SitemapStream({
    hostname: "https://www.kainiuinvestmentsltd.com",
  });
  const indexWriteStream = createWriteStream(sitemapIndexPath);

  indexStream.pipe(indexWriteStream);

  // Add main sitemap to index
  indexStream.write({
    url: "/sitemap.xml",
    lastmod: new Date().toISOString().split("T")[0],
  });

  indexStream.end();

  return streamToPromise(indexStream);
};

// Uncomment the following lines if you want to generate a sitemap index
// generateSitemapIndex()
//   .then(() => console.log("Sitemap index generated!"))
//   .catch(err => console.error("Sitemap index generation failed:", err));
