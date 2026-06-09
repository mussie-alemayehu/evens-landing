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
      "We're building EVENS for training companies, conference organizers, NGOs, and corporate teams in Addis Ababa. It handles QR check-in, live attendance data, and reports that do not leave you in Excel for four hours after the event.",
    primaryCta: "→ Share Your Experience",
    secondaryLine: "Takes 3 minutes. Helps us build the right thing.",
  },
  problem: {
    label: "The Current Reality",
    headline:
      "Event organizers in Addis are running professional events on tools that were never built for the job.",
    paragraphs: [
      "You start with a Google Form. Attendees fill it out. On the morning of the event, you export the responses to Excel, clean the sheet, sort the names, print it, or send it to your volunteers on WhatsApp and hope they all open the same version.",
      "At the door, someone scrolls through the spreadsheet name by name while a line builds behind them. Walk-ins show up and you add them to a notebook. Two volunteers work from two different lists. Someone says they registered, but their name is missing. The session starts late.",
      "After the event, you reconcile the printed list, the walk-in notebook, and the late registrations that came in after you exported the file. You figure out who registered, who showed up, and who slipped through the gaps. Then you build the attendance report by hand. If you issue certificates, you spend the next morning running a mail merge.",
      "Organizers across Addis still run events this way. It wastes staff time and gives attendees a bad first impression.",
    ],
  },
  painPoints: {
    label: "What We Hear from Organizers",
    headline: "The problems we're building to eliminate",
    items: [
      {
        title: "The check-in line that shouldn't exist",
        body: "Under pressure, a volunteer can spend 30 to 60 seconds searching a sorted Excel sheet for one name. At 200 people, the line reaches the door before the first session starts. A QR scan can check someone in in under two seconds. Organizers here still do not have that tool.",
      },
      {
        title: "Multiple lists that don't match",
        body: "When each volunteer works from a different attendee list, one printed yesterday, one exported this morning, one shared in a WhatsApp message, you spend the event fixing list problems instead of running the room. Walk-ins make it worse. By the end, you have three attendance records and none of them is complete.",
      },
      {
        title: "No visibility while the event is running",
        body: "While the event is running, you cannot see how many people have arrived, what share of registrants showed up, or whether the room is close to full. You find out when someone says there are no seats left, or when you count chairs after the event.",
      },
      {
        title: "Hours of post-event data work",
        body: "When the event ends, the admin work starts. You reconcile the attendance list, remove duplicates, add walk-ins, format the report, and prepare certificates for training participants. That work takes three to five hours after each event. If your team runs events every week, the hours stack up fast.",
      },
      {
        title: "Collecting payment is still manual",
        body: "For paid events, organizers ask attendees to transfer money to a bank account and send a screenshot. Someone then checks each screenshot, confirms the amount, and adds the person to the list. Attendees get no instant confirmation, no immediate ticket, and no protection against fake proof of payment.",
      },
    ],
  },
  solution: {
    label: "The Solution",
    headline:
      "A registration and check-in tool that works the way events in Addis actually work.",
    body: "We're building EVENS around local constraints. Organizers here use phone numbers as the main identifier, send tickets over SMS and WhatsApp, lose venue WiFi at the worst time, collect payment through Telebirr and CBE Birr, and need Amharic support across the product.",
    features: [
      {
        title: "QR Code Check-in That Works Offline",
        body: "After someone registers, they receive a QR code by SMS or WhatsApp. At the door, a volunteer scans it from a phone. Before the event starts, the app downloads the full attendee list, so check-in keeps working when the venue internet drops. Once the connection comes back, the app syncs the records.",
      },
      {
        title: "One Registration Page, Not a Google Form",
        body: "Each event gets its own registration page. You send the link by SMS or WhatsApp. Registrations go straight into the attendee list, so nobody exports, reformats, or copies rows into Excel. Staff can add walk-ins at the door in under ten seconds, and they appear in the same list.",
      },
      {
        title: "Real-Time Attendance Dashboard",
        body: "While the event is running, you can check your phone and see how many people registered, how many checked in, and how many you still expect. You can decide when to start, whether the room is filling up, and what changed at the door. After the event, the same record becomes your attendance report.",
      },
      {
        title: "Attendee Reports Without the Manual Work",
        body: "After the event, you can export one attendance record with registrations, arrivals, and payment status. Training teams can use the same list to generate participation certificates. Work that used to take three hours turns into one download.",
      },
      {
        title: "Local Payment Collection",
        body: "For paid events, attendees pay through Telebirr or CBE Birr. The system confirms the payment and issues the QR ticket when the payment clears. Your team no longer checks screenshots by hand or chases fake confirmations.",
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
    body: "If you run training sessions, conferences, workshops, or community programs and you are tired of tracking attendance in spreadsheets, we want to hear how you handle it now. EVENS is in development, and we're talking to organizers first so we build the parts that matter.",
    button: "→ Share Your Experience",
    reassurance: "No sales pitch. No spam. Takes 3 minutes.",
  },
  footer: {
    tagline: "EVENS. Event registration and check-in built for Addis Ababa.",
    status: "Currently in development. Launching in Ethiopia.",
    formLink: "Participate in our research →",
  },
} as const;
