# Assumptions

This document records the assumptions under which the HLJ Landing Page has been designed and built. These must be reviewed and validated before or shortly after launch.

---

## Data & Content

- **No internal system access.** This site does not connect to any CRM, bond origination platform, or internal database at build time. All content is static or manually maintained in `/src/content`.
- **No live rate feeds.** Interest rate examples (e.g. prime rate, bond rates) shown in calculators or copy are illustrative only and must be updated manually when rates change.
- **No real applicant data is stored on this site.** Any form submissions are routed to an external service (e.g. email, Formspree, or a future CRM integration). The site itself is stateless with respect to user data.

---

## Strategy & Positioning

- **Directional strategy only.** The messaging, value propositions, and section structure reflect the operator's intent as understood at the time of build. Final copy, tone, and emphasis require sign-off from Kharmen Mathios before launch.
- **No competitor analysis has been conducted** as part of this build. Positioning claims should be verified independently.
- **Target personas are assumed** based on typical South African home loan origination clients. Validation through real client feedback is recommended post-launch.

---

## Legal & Compliance

- **POPIA compliance is the operator's responsibility.** The site must include a Privacy Policy and appropriate consent language on all forms before going live. Placeholder sections exist but must be reviewed by a qualified professional.
- **FSCA / NCA references** in any content are for informational purposes only and must be verified for accuracy and current regulatory alignment.
- **No financial advice is rendered** through this site. All calculators and estimates are indicative only and must carry appropriate disclaimers.

---

## Technical

- **Vercel free tier assumed** unless otherwise arranged. If traffic scales, upgrade to Pro may be required.
- **No custom domain DNS** has been configured as part of this project. That step is the operator's responsibility.
- **Email delivery** for form submissions relies on a third-party service (to be configured). This is not included in the initial build scope.

---

## Post-Approval Validation Checklist

Before launch, the following must be confirmed by the operator:

- [ ] All copy reviewed and approved
- [ ] Interest rate figures updated to current prime rate
- [ ] Privacy Policy and POPIA consent language reviewed
- [ ] Form submission destination confirmed and tested
- [ ] Contact details (phone, email, WhatsApp) verified
- [ ] Logo and brand assets approved for web use
- [ ] Google Analytics / Vercel Analytics configured
- [ ] Domain connected and SSL verified
