export const landingPageContent = {
  logo: "EVENS",
  navLinks: [
    { label: "About", href: "#about" },
    { label: "What We're Building", href: "#what-were-building" },
    { label: "Share Your Experience", href: "https://forms.gle/rejhmmaTaFdfFeYJ8" },
  ],
  hero: {
    headline:
      "Managing 200 attendees with a spreadsheet and a clipboard is not a system.",
    subheadline:
      "EVENS is an event registration and check-in tool being built for training companies, conference organizers, NGOs, and corporate teams in Addis Ababa — with QR check-in, real-time attendance data, and reports that don't require four hours of Excel work after the event.",
    primaryCta: "→ Share Your Experience",
    secondaryLine: "Takes 3 minutes. Helps us build the right thing.",
  },
  problem: {
    label: "The Current Reality",
    headline:
      "Event organizers in Addis are running professional events on tools that were never built for this.",
    paragraphs: [
      "You create a Google Form for registration. Attendees fill it out. You export the responses to Excel the morning of the event. You format it, sort it, print it — or you share it to a WhatsApp group for your volunteers and hope they all have the same version.",
      "At the door, someone scrolls through the spreadsheet looking for each name while a line forms behind them. Walk-ins arrive and you add them to a notebook. Two volunteers have different lists. Someone registered but their name isn't on the sheet and they're certain they filled the form. The session starts late.",
      "After the event, you sit down to reconcile everything — the printed list, the walk-in notebook, the late registrations that came in after you exported. You try to figure out who actually showed up versus who registered. You build the attendance report from scratch. If you issue participation certificates, you do a mail merge that takes most of the next morning.",
      "This is how nearly every event in Addis gets managed today — and it is a waste of your time and a poor first impression for your attendees.",
    ],
  },
  painPoints: {
    label: "What We Hear from Organizers",
    headline: "The problems we're building to eliminate",
    items: [
      {
        title: "The check-in line that shouldn't exist",
        body: "Scanning through a sorted Excel sheet for each attendee's name takes 30–60 seconds per person when there's pressure. At 200 people, that is a queue that runs out the door before the first session starts. The technology to check someone in with a QR code scan in under two seconds exists — it just hasn't been built for this market.",
      },
      {
        title: "Multiple lists that don't match",
        body: "When your check-in volunteers each have a different version of the attendee list — one printed yesterday, one exported this morning, one in a WhatsApp message — you spend the event resolving discrepancies instead of managing it. Walk-ins make this worse. You end up with three separate records of who attended, none of them complete.",
      },
      {
        title: "No visibility while the event is running",
        body: "Right now, while your event is happening, you have no idea how many people have actually arrived, what percentage of registrants showed up, or whether you're approaching room capacity. You find out when someone tells you the room is full — or when you count chairs after the fact.",
      },
      {
        title: "Hours of post-event data work",
        body: "The event ends and the work begins. Reconciling the attendance list, removing duplicates, adding walk-ins, formatting for reporting, generating certificates for training participants — this is three to five hours of administrative work that happens after every single event. For organizations that run events weekly, this is a permanent drain on staff time.",
      },
      {
        title: "Collecting payment is still manual",
        body: "For paid events, organizers are currently asking attendees to transfer to a bank account and send a screenshot as proof. Someone has to verify each screenshot manually, confirm the amount, and add the person to the list. There is no automated confirmation, no instant ticket delivery, and no protection against fabricated screenshots.",
      },
    ],
  },
  solution: {
    label: "The Solution",
    headline:
      "A registration and check-in tool that works the way events in Addis actually work.",
    body: "EVENS is designed specifically for this market — not adapted from a Western product with USD pricing and email-first assumptions. That means phone number as the primary identifier, QR tickets delivered by SMS and WhatsApp, offline-capable check-in that doesn't fail when the venue WiFi does, payment via Telebirr and CBE Birr, and Amharic language support throughout.",
    features: [
      {
        title: "QR Code Check-in That Works Offline",
        body: "Attendees receive their QR code by SMS or WhatsApp after registering. At the door, your volunteer scans it from their phone. The check-in app pre-downloads the full attendee list before the event, so it works without an internet connection — because venue connectivity in Addis is not something you can depend on. Everything syncs to the backend when connectivity returns.",
      },
      {
        title: "One Registration Page, Not a Google Form",
        body: "Attendees register through a dedicated page built for your event. The link goes out via SMS or WhatsApp. The data goes directly into your attendee list — no export, no reformatting, no copy-pasting into Excel. Walk-ins are added at the door in under ten seconds and appear in the same list.",
      },
      {
        title: "Real-Time Attendance Dashboard",
        body: "During the event, you can see — from your phone — how many people have registered, how many have checked in, and how many are still expected. No more guessing whether the room will fill or whether to start early. After the event, the same data becomes your attendance report.",
      },
      {
        title: "Attendee Reports Without the Manual Work",
        body: "After your event, your complete attendance record — who registered, who showed up, when they arrived, how they paid — is ready for export. For training events, participation certificates can be generated from that list automatically. The three hours you currently spend on post-event administration becomes a single download.",
      },
      {
        title: "Local Payment Collection",
        body: "For paid events, attendees pay through Telebirr or CBE Birr. Confirmation happens automatically. The QR ticket is issued the moment payment clears — no manual screenshot verification, no missed payments, no fabricated confirmations.",
      },
    ],
  },
  audiences: {
    label: "Built For",
    headline: "If you organize events in Addis Ababa, this is for you.",
    items: [
      {
        title: "Training Companies",
        body: "Running CPD programs, professional certification workshops, or skills-based training with 50–300 participants",
      },
      {
        title: "Corporate Teams",
        body: "Managing internal conferences, offsites, product launches, or town halls where attendance records matter",
      },
      {
        title: "NGOs & Development Organizations",
        body: "Running workshops, stakeholder consultations, or community programs that require participant reports for funders",
      },
      {
        title: "Conference Organizers",
        body: "Managing multi-session events where registration data, check-in speed, and post-event reporting are all critical",
      },
      {
        title: "Church & Community Organizations",
        body: "Running programs that need structured registration and headcount without complex software",
      },
    ],
  },
  ctaSection: {
    headline: "Help us build the event tool Addis needs.",
    body: "If you run training sessions, conferences, workshops, or community programs and you are tired of managing attendance with spreadsheets — we want to hear from you. EVENS is coming, and we are talking to organizers first to make sure we build what actually matters.",
    button: "→ Share Your Experience",
    reassurance: "No sales pitch. No spam. Takes 3 minutes.",
  },
  footer: {
    tagline: "EVENS — Event registration and check-in built for Addis Ababa.",
    status: "Currently in development. Launching in Ethiopia.",
    formLink: "Participate in our research →",
  },
} as const;
