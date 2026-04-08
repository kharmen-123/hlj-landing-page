// Site-wide metadata — update before launch
export const site = {
  name: "Homeloan Junction",
  tagline: "Your trusted bond originator in South Africa",
  description:
    "Get pre-qualified for a home loan with Homeloan Junction. Expert bond origination, affordability checks, and personalised service.",
  contact: {
    name: "Kharmen Mathios",
    phone: "", // TODO: add phone number
    email: "", // TODO: add email address
    whatsapp: "", // TODO: add WhatsApp number
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hlj.co.za",
}
