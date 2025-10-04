export function waLink({ text, campaign = "sitewide" }) {
  const base = "https://wa.me/529541580037";
  const url = new URL(base);
  url.searchParams.set("text", text);
  url.searchParams.set("utm_source", "web");
  url.searchParams.set("utm_medium", "cta");
  url.searchParams.set("utm_campaign", campaign);
  return url.toString();
}
