// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.woodsholeislandtours.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.woodsholeislandtours.com/","title_tag":"Woods Hole boat tours & private charters | Woods Hole Island Tours","meta_description":"Enjoy custom Woods Hole boat tours, island hopping, sightseeing and beach excursions around the Elizabeth Islands and Martha’s Vineyard for groups up to 6."},{"page_url":"https://www.woodsholeislandtours.com/faq","title_tag":"Woods Hole sightseeing tours FAQ | Woods Hole Island Tours","meta_description":"Find answers about Woods Hole sightseeing, custom boat tours, private charters and beach excursions. Learn what to bring, reservations, parking and more."}],"keywords":["Woods Hole boat tours","Island hopping tours Woods Hole","Falmouth boat tours","Woods Hole private charters","Woods Hole sightseeing","Custom boat tours Woods Hole","Custom boat tours Falmouth","Falmouth beach excursions","Woods Hole beach excursions","Falmouth private charters"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.woodsholeislandtours.com/#localbusiness",
  "name": "Woods Hole Island Tours",
  "url": "https://www.woodsholeislandtours.com/",
  "image": [
    "https://static.wixstatic.com/media/8c331a_2e1ab7d81eb74ab3802928467b6f60e3%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/8c331a_2e1ab7d81eb74ab3802928467b6f60e3%7Emv2.png",
    "https://static.wixstatic.com/media/8c331a_1d9d254ae49f4c09aefb7dc3e805dd59~mv2.png/v1/fill/w_981,h_372,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Woods%20Hole%20Harbor%20(2).png"
  ],
  "logo": "https://static.wixstatic.com/media/8c331a_2e1ab7d81eb74ab3802928467b6f60e3%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/8c331a_2e1ab7d81eb74ab3802928467b6f60e3%7Emv2.png",
  "description": "Private custom boat tours and charters from Woods Hole, MA around the Elizabeth Islands and Martha's Vineyard for groups of up to six people.",
  "telephone": "+1-508-566-0062",
  "email": "landfall46@aol.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "9 Luscombe Ave.",
    "addressLocality": "Woods Hole",
    "addressRegion": "MA",
    "postalCode": "02543",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "41.523",
    "longitude": "-70.671"
  },
  "areaServed": [
    {
      "@type": "Place",
      "name": "Woods Hole, MA"
    },
    {
      "@type": "Place",
      "name": "Elizabeth Islands"
    },
    {
      "@type": "Place",
      "name": "Martha's Vineyard"
    }
  ],
  "founder": [
    {
      "@type": "Person",
      "name": "Captain Donny Estes",
      "description": "Born and raised in Woods Hole, Donny has been boating in these waters for over 40 years and started Woods Hole Island Tours to share the local islands, waters, and beaches with visitors."
    },
    {
      "@type": "Person",
      "name": "Captain Stacey Reeves",
      "description": "Avid boater and fishing club advocate with over 12 years of experience around the Elizabeth Islands, offering knowledgeable and memorable tours."
    }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-508-566-0062",
    "contactType": "customer service",
    "areaServed": "US",
    "availableLanguage": "en"
  },
  "sameAs": [],
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "opens": "08:00",
    "closes": "20:00",
    "validFrom": "2025-05-01",
    "validThrough": "2025-10-31"
  },
  "paymentAccepted": [
    "Cash",
    "Credit Card",
    "Venmo"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Boat Tours and Private Charters",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Custom Private Boat Tours (1–4 Hours)",
        "price": "200.00",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "200.00",
          "priceCurrency": "USD",
          "unitCode": "HUR",
          "name": "Custom Tours 1–4 Hours",
          "description": "Private custom boat tours for up to 6 passengers around Woods Hole, the Elizabeth Islands, and Martha's Vineyard."
        },
        "description": "Custom private boat tours for up to 6 people including options such as island hopping, sightseeing, beach excursions, swimming, snorkeling, office parties, weddings, special events, and more. Additional 12% taxes and fees apply.",
        "eligibleCustomerType": "https://schema.org/BusinessConsumer",
        "availability": "https://schema.org/InStock"
      }
    ]
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Custom Private Boat Tours (1–4 Hours)",
      "price": "200.00",
      "priceCurrency": "USD",
      "description": "Custom private boat tours for up to 6 passengers from Woods Hole, MA, with flexible itineraries including island hopping, beach excursions, snorkeling, and special events. Additional 12% taxes and fees apply.",
      "itemOffered": {
        "@type": "Service",
        "name": "Private Boat Tour",
        "serviceType": "Boat tour and private charter",
        "areaServed": [
          "Woods Hole, MA",
          "Elizabeth Islands",
          "Martha's Vineyard"
        ]
      }
    }
  ],
  "subjectOf": {
    "@type": "FAQPage",
    "@id": "https://www.woodsholeislandtours.com/faq#faq",
    "url": "https://www.woodsholeislandtours.com/faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do I need to make a reservation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, please call and make a reservation at least 6 hours in advance."
        }
      },
      {
        "@type": "Question",
        "name": "What does \"Custom Tour\" mean?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Custom tour means that you decide how you would like to spend the day. You get the whole boat, up to 6 passengers, and we can provide recommendations while you design your own itinerary."
        }
      },
      {
        "@type": "Question",
        "name": "I'm worried about getting seasick. What happens if I don't feel well?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If you don’t feel well, we can head to the nearest beach or return to the dock, depending on your preference."
        }
      },
      {
        "@type": "Question",
        "name": "Can I bring children?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, children of all ages are welcome."
        }
      },
      {
        "@type": "Question",
        "name": "What should I bring on the tour?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Optional items include food, beverages, towels, sun block, bathing suit, hat, sunglasses, camera, and an extra set of clothing. Water shoes are highly recommended."
        }
      },
      {
        "@type": "Question",
        "name": "What comes included with the tours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide ice, masks and snorkels, and beach games."
        }
      },
      {
        "@type": "Question",
        "name": "What should I expect for customer service?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can arrange for us to supply just about anything you’d like—just let us know. We are unable to provide alcoholic beverages, but we can supply glassware for special occasions."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide food or should I bring my own?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You need to supply your own food and beverages."
        }
      },
      {
        "@type": "Question",
        "name": "What is a \"Happy Hour Tour\"?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A Happy Hour Tour is about a 45-minute, slow-going tour of Woods Hole Harbor, available for singles or groups."
        }
      },
      {
        "@type": "Question",
        "name": "What happens in case of bad weather?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The captain will decide if cancellation is necessary based on the weather conditions."
        }
      },
      {
        "@type": "Question",
        "name": "Where do we embark?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You embark in Woods Hole at the Landfall Restaurant dock."
        }
      },
      {
        "@type": "Question",
        "name": "Where can I park for my tour?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Parking options include one of the town’s 140 metered spots, WHOI Dyers dock parking lot (approximately $5.00 per day on weekends only), and the Fisheries parking lot (free on weekends)."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
