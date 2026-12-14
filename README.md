# KindHands Foundation

A complete charity / NGO website — original fictional brand — built as part of MD Tamim Hasan's professional websites pipeline.

## Pages
- `index.html` — mission hero with quick-give widget (monthly/one-time, impact-tied amounts), animated impact stats, cause categories, urgent appeals, how-we-work, stories, where-your-money-goes, testimonials
- `causes.html` — 12 live appeals with search, category chips, location filter and 5 sort orders
- `cause.html?id=…` — cause detail with progress bar, gift tiers, recent donors, save/share, sticky donate panel, related causes
- `donate.html` — full donation flow: cause picker, frequency toggle, preset + custom amounts with live impact line, fee-cover, dedication, donor details, card / mobile banking / bank transfer with validation, live summary, thank-you modal with receipt reference
- `impact.html` — animated outcomes, spending breakdown table, field stories, downloadable reports, verification process
- `volunteer.html` — 8 roles with search/filter/sort and a working application form
- `about.html`, `contact.html`, `faq.html` — story, team, governance, contact form, searchable FAQ accordion
- `login.html`, `signup.html`, `forgot.html` — account system (password stored only as a salted-style hash in the browser, never sent anywhere)
- `dashboard.html` — donor dashboard: totals, donation history with downloadable receipts, monthly gift pause/resume/cancel, saved causes, volunteer applications with withdraw, profile & password settings

All data persists in `localStorage`; donations update cause progress everywhere. Dark/light theme, phone-responsive, no dead links.

Photography: Pexels (free license), downloaded into `images/` — see `images/SOURCES.md`.
