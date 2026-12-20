export const WEB = "/services/web-design-and-development";

/** The four packages of the web service. Each one includes the one before it. */
export const PACKAGES = [
  {
    name: "Website fixes",
    short: "Slow pages, a broken form, a layout that fails on a phone.",
    title: "Your site stays. The problems go.",
    text: "A slow homepage, a form that sends nothing, a page that falls apart on a phone. Fixed on the website you already have.",
    points: [
      "A list of what is wrong before any work starts",
      "Speed, mobile layout, forms and outdated pages",
      "Measured before and after",
    ],
    price: "Up to €50, once",
  },
  {
    name: "Website design and development",
    short: "A new site that says what you do, for whom and where.",
    title: "A new website, designed first and then built.",
    text: "A site that says what you do, for whom and where, with a page per service and a clear way to get in touch.",
    points: [
      "Everything in Website fixes",
      "Design approved before a page is built",
      "Text per service, and a form that reaches your inbox",
      "Next.js or WordPress, in your own name",
    ],
    price: "€250, once",
  },
  {
    name: "Findability: SEO and GEO",
    short: "Found on Google, and named by AI assistants.",
    title: "Found on Google, and named by AI assistants.",
    text: "People search on Google and ask ChatGPT, Gemini or Copilot. Both reward the same work: clear pages that answer real questions on a fast site.",
    points: [
      "Everything in Website design and development",
      "Technical SEO and structured data",
      "Pages per service and per town",
      "Answers that AI assistants can read and quote",
    ],
    price: "€350 once, then €250 a month",
  },
  {
    name: "Paid advertising",
    short: "Google Ads and social ads, for when you want enquiries now.",
    title: "Google Ads and social ads, for enquiries now.",
    text: "Ads put you in front of people who are looking today. Each campaign gets its own landing page, so a click has somewhere useful to go.",
    points: [
      "Everything in Findability: SEO and GEO",
      "Google Ads and social ads from your own accounts",
      "A landing page that matches each ad",
      "A monthly report: spend, enquiries, cost per enquiry",
    ],
    price: "€500 once, then €350 a month, excluding ad budget",
  },
];
