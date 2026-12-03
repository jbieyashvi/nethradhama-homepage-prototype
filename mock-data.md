# Mock data and content sources

This file lists every piece of content on the homepage prototype that is **sample content** (written for the prototype) or **sourced but unverified** (taken from nethradhama.org and still to be confirmed). The short checklist is in `content-to-verify.md`.

Nothing here is a confirmed hospital fact until Nethradhama signs it off.

---

## 1. Sample content (written for this prototype)

This copy is neutral, patient-friendly placeholder text. It makes no medical, outcome or statistical claims, and it should be reviewed or replaced before going live.

| Where | Sample content |
| --- | --- |
| Hero | Headline "Clear answers. Thoughtful eye care." and the supporting line beneath it. The "Find the right clinic → Start with your symptoms" card links to the finder. |
| Symptom finder | The symptom chip wording, such as "Cloudy or blurred vision" and "My child squints or holds books close". |
| Treatments | The "See specialists" link in each panel (it only filters the doctors list; myopia and neuro-ophthalmology have no listed doctor, so no link). The one-line descriptions for all nine specialities in the treatments explorer (cataract, laser vision correction, retina, glaucoma, cornea, paediatric & squint, myopia, orbit & oculoplasty, neuro-ophthalmology) and the section intro. Procedure tags are shown only where sourced (cataract, laser vision correction). **Needs clinical review.** |
| Why choose | Short headings that summarise points already on nethradhama.org (see section 2). |
| About | The story paragraph wording (the facts in it are in section 2). |
| Your visit | The four steps (Book your visit, Register at the front desk, Examination & tests, Discuss your care plan) and the "What to bring" list (photo ID, glasses or lenses, previous reports, someone to accompany you). Includes the note that dilation can blur vision for a while. |
| FAQs (labelled "Sample answer" on the page) | **Referral:** "No referral is needed…". **First visit:** "Please plan for a few hours…". **Insurance:** "Many health insurance policies cover eye surgery…". All three need confirmation. |
| FAQs (other) | The timings answer ("Timings vary by centre…") and the emergency answer (it points to the emergency number). |
| Appointment form | Heading "Request a callback" and the reassurance line "Nothing is booked until our team calls you to confirm a time." Also the field labels, the time options (Morning / Afternoon / Evening) and the confirmation message. |
| Prototype notices | **Removed from the page at the client's request.** The form still sends nothing (see below). Its confirmation now reads "Thank you, [name]. Our team will call [phone] to confirm: …", which is only true once a real backend exists. |

### Form behaviour (prototype only)
- Validation and the confirmation message run only in the browser.
- **Nothing is sent or stored.** There is no backend, no network request and no local storage.

---

## 2. Sourced from nethradhama.org: still to verify

| Item | Value used on the page | Where it appears |
| --- | --- | --- |
| NABH | "First NABH-accredited eye hospital in India (2008)" | Hero proof point |
| Accreditations | ISO 9001:2015; NABH Eye Care Organisation accreditation at Jayanagar | About facts |
| Teaching | Fellowship & optometry training programmes | About facts |
| History | "Since 1994", "began in Jayanagar" | Hero, About |
| Centres | 8 centres: Jayanagar, Rajajinagar, Indiranagar, Whitefield and Yelahanka (Bengaluru), plus Mysuru, Mangaluru and Davangere | Hero, Locations |
| Addresses and branch phone numbers | As listed on the branches page | Locations cards. Each "Get directions" link is a Google Maps search for "Nethradhama Eye Hospital, [address]", not a verified map pin; replace it with each centre's official Maps link. |
| Enquiry number | 080 2608 8000 | Top contact strip, appointment section and Jayanagar row only |
| Emergency number | 98451 95898 (eye emergencies only) | Appointment section and the emergency FAQ |
| Unused number | 080-4833 9999 is also listed on the site but not used on the page | n/a |
| Emails | care@ (appointment section); feedback@ and hrd@ (footer) | n/a |
| Registration fee | One-time ₹100 for new patients | FAQ only |
| Leadership | Prof. Dr. Sri Ganesh (Chairman & Managing Director), Dr. Supriya Sriganesh (Executive Director) | About, Doctors |
| Doctors | Six real doctors, names and designations exactly as on /our-doctors | Doctors |
| Why-choose points | Sub-speciality clinics led by sub-speciality ophthalmologists; diagnostic and therapeutic equipment in-house; SMILE Pro, LASIK, laser-assisted and micro-incision cataract, ICL and phakic IOL; a dedicated anaesthesia clinic | Why choose |
| Treatment list | 17 services named on the site (full list), with 3 featured and 6 compact links | Treatments |
| Legal entity | "Nethradhama Hospitals Pvt. Ltd." | Footer |
| Social URLs | Facebook, Instagram, YouTube, LinkedIn, X | Footer |

**Doctors are not sample profiles.** They are real people listed on the official site, so they are shown with their own official portraits from nethradhama.org. No stock or generated face is used, and no credential is added beyond the official designation. If fictional profiles are ever needed, label them "Sample doctor" and do not use a real name or photo.

### Timings: conflicting on the source site, so not shown

| Source | Location | Mon–Sat | Sunday |
| --- | --- | --- | --- |
| Contact page: hospital | Jayanagar | 8 AM–9 PM | 9 AM–1 PM |
| Contact page: appointments | Jayanagar | 8:30 AM–7 PM | 9 AM–12 PM |
| Branches page | Jayanagar | 8 AM–9 PM | 8 AM–1 PM |
| Branches page | Rajajinagar | 9 AM–8 PM | 9 AM–1 PM |
| Branches page | Other branches | 8:30 AM–8 PM | 9 AM–1 PM |

Instead, the page says: "Please call your centre to confirm timings before you visit."

---

## 3. Images and brand assets

| Where | File | Status |
| --- | --- | --- |
| Hero | `public/images/interim-diagnostic-scan.jpg` | **Interim.** Taken from the brand guideline's style-reference page; licence unknown; only 567 × 852 px. Replace it with an approved, calm eye-examination photo of at least 1600 × 1600 px. |
| About | `public/images/interim-surgeon-microscope.jpg` | **Interim**, same source. Ideally replace with an approved clinician-with-patient or diagnostic-care photo. |
| Treatments, Your visit | None (layouts without photos) | Add an approved photo only once one is supplied. |
| Doctors, About (leader avatars) | `public/images/doctors/*.jpg` (six files, 500 × 500) | **Interim.** Official portraits copied from nethradhama.org/our-doctors (February and June 2026 uploads). Confirm Nethradhama is happy for them to be used, and swap in high-resolution originals. `doctor-placeholder.svg` and `sample-doctor-*.svg` are unused fallbacks. |
| Unused | `interim-eye-closeup.jpg`, `interim-patient-thinking.jpg` | Not used on the page; safe to delete. |
| Logo | PNG extracted from the brand PDF | Replace with the SVG master and reverse files. |
| Favicon | Not supplied | n/a |
| Hero grid lines | CSS decoration only | They do not suggest scanning or diagnosis. |

## 4. Deliberately not shown

- Patient and surgery statistics, which differ between pages of the source site.
- Awards, testimonials and outcome claims.
- Pharmacy, opticals and laboratory services, because no source was found for them.
