export const SITE = {
  email: "info@dealsorigin.com",
  whatsappNumber: "201010701150", //
  whatsappMessage: "Hello Deals Origin, I want to inquire about your services.",
  location: "40 Hassan Pasha Taher, Kafr Abdo, Alexandria",
  mapLink: "https://maps.app.goo.gl/D642Qk8hWXsXFMLU9",
  // Every "Request a Quote" action points at the homepage contact section.
  quoteHref: "/#contact",
};

export const whatsappHref = (message: string = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
