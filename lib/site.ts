/**
 * Business details used in page copy, metadata, and structured data.
 * Replace url, phone, and email with the live ones before publishing.
 * The 555 number is reserved for fiction and will not reach a real line.
 */
export const site = {
  name: "North Central Tree Care",
  url: "https://www.northcentraltreecare.com",
  phoneDisplay: "(978) 555-0198",
  phoneTel: "+19785550198",
  email: "hello@northcentraltreecare.com",
  hours: "Monday–Saturday, 7:00 a.m.–6:00 p.m.",
  region: "North Central Massachusetts",
  description:
    "Tree removal, pruning, stump grinding, and storm cleanup for Fitchburg, Leominster, Gardner, and the hill towns of North Central Massachusetts.",
} as const;

export const phoneHref = `tel:${site.phoneTel}`;
