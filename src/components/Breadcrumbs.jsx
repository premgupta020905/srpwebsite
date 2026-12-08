import { useLocation } from "react-router-dom";

const SITE_URL = "https://trionce.in";

const pageNames = {
  "/about": "About",
  "/services": "Services",
  "/industries": "Industries",
  "/our-work": "Our Work",
  "/insights": "Insights",
  "/contact": "Contact",
};

function Breadcrumbs() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const currentPage = pageNames[normalizedPath];

  // The homepage has no breadcrumb trail to display.
  if (!currentPage) return null;

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: currentPage,
      item: `${SITE_URL}${normalizedPath}`,
    },
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>

      <nav
        aria-label="Breadcrumb"
        className="mx-auto w-full max-w-7xl px-4 py-3 text-sm text-slate-500"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a
              href="/"
              className="transition-colors hover:text-slate-900"
            >
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-slate-800">
            {currentPage}
          </li>
        </ol>
      </nav>
    </>
  );
}

export default Breadcrumbs;
