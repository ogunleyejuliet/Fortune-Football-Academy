export type ProgrammeInterest = "foundation" | "tdp" | "unsure";

export interface FaqItem {
  id: string;
  category: "Getting started" | "Training and visits" | "Membership and payments";
  question: string;
  answer: string;
  actionLabel?: string;
  actionHref?: string;
  featuredOnHome?: boolean;
}

export interface KitItem {
  id: string;
  name: string;
  description: string;
  width: number;
  centre: number;
}

export const SITE_INFO = {
  name: "Fortune Football Academy",
  shortName: "FFA",
  location: "Lagos, Nigeria · Est. 2020",
  tagline: "Every touch counts.",
  lanyardItems: ["Fortune Football Academy", "Lagos, Nigeria", "Every touch counts"],
  signInDialog: {
    title: "Sign in to Fortune",
    body: "The portal is unavailable in this preview. You can still compare programmes and explore the registration steps.",
    primaryLabel: "Browse programmes",
    primaryHref: "/programmes",
  },
  privacy: {
    title: "How we use your details",
    body: "We use your name, email, phone number and programme interest to respond to your enquiry. The message is optional. Please leave out your child’s personal details, medical information and payment references.",
  },
} as const;

export const HOME_CONTENT = {
  hero: {
    location: "Lagos, Nigeria · Est. 2020",
    headlineLines: ["BORN TO PLAY.", "TRAINED TO GROW."] as const,
    supportingCopy:
      "Fortune Football Academy develops young footballers through expert coaching, competitive matches and a structured pathway for growth.",
    primaryCta: { label: "Register your kid", href: "/enquire" },
    secondaryCta: { label: "Find the right programme", href: "/programmes" },
  },
  academyIntro: {
    label: "The academy",
    heading: "One team. Every player.",
    body: "Some children come to us for their first taste of team football. Others already play every weekend and want a tougher challenge. Since 2020, Fortune Football Academy has helped young players in Lagos take their next step.",
    cta: { label: "Meet the academy", href: "/about" },
  },
  programmes: {
    label: "Programmes",
    heading: "Where should my child start?",
    cards: [
      {
        title: "Foundation",
        eligibility: "Open enrolment",
        description:
          "For children learning to play with a team. Practise a first touch, take on a defender and find space to receive a pass. Your child can join without a trial.",
        ctaLabel: "Explore Foundation",
        ctaHref: "/programmes#foundation",
      },
      {
        title: "Talent Development",
        eligibility: "Assessment required",
        description:
          "For experienced players ready to work on their decisions under pressure. A coach assesses each applicant before admission.",
        ctaLabel: "Explore Talent Development",
        ctaHref: "/programmes#tdp",
      },
    ],
    compareLabel: "Compare programmes",
    compareHref: "/programmes#compare",
    unsureLabel: "Help me choose",
    unsureHref: "/enquire?programme=unsure",
  },
  coachingAndFacilities: {
    coaching: {
      label: "Coaching at Fortune",
      heading: "After a missed pass.",
      quote:
        "“You spotted your teammate’s run. Next time, take your first touch into space so you have time to pass.”",
      body: "That’s the kind of feedback we aim for at FFA. A player hears what went well, gets one thing to practise and tries again.",
      ctaLabel: "See how we coach",
      ctaHref: "/coaches",
    },
    facilities: {
      label: "On the pitch · Lagos",
      heading: "See where we train.",
      body: "Planning a visit in Lagos? Check the pitch, session time and visitor arrangements with the academy before you travel.",
      ctaLabel: "Plan a visit",
      ctaHref: "/facilities",
    },
  },
  steps: {
    heading: "From enquiry to kick-off.",
    items: [
      {
        title: "Start a conversation",
        body: "Share your contact details and the programme you’re considering. Choose “Not sure yet” if you’d like help deciding.",
      },
      {
        title: "Register your child",
        body: "Once you agree on a programme, we’ll email a secure Paystack link. Registration costs ₦20,000 per child and opens access to onboarding.",
      },
      {
        title: "Get ready to play",
        body: "Complete your child’s profile. Foundation players can choose a membership. Talent Development applicants need to qualify at an assessment first. Membership is a separate payment.",
      },
    ],
    ctaLabel: "Start an enquiry",
    ctaHref: "/enquire",
  },
  kitsHeading: "What we wear.",
  faqsSection: {
    label: "Parent FAQs",
    heading: "Before you join.",
    ctaLabel: "All parent FAQs",
    ctaHref: "/faqs",
  },
  joinSection: {
    label: "Enquiries · Lagos",
    heading: "Register your kid.",
    body: "Start with your contact details. An academy representative will get in touch to help you choose a programme.",
    secondaryBody: "Just have a question? Select “Not sure yet” and leave a message.",
    note: "No payment today.",
  },
} as const;

export const KITS: KitItem[] = [
  {
    id: "home",
    name: "Home",
    description: "Navy and sunshine yellow. Our matchday shirt for girls and boys.",
    width: 357,
    centre: 201,
  },
  {
    id: "away",
    name: "Away",
    description: "Sunshine yellow takes the lead for away days.",
    width: 330,
    centre: 554,
  },
  {
    id: "third",
    name: "Third",
    description: "White with navy trim for a change of colours.",
    width: 339,
    centre: 894,
  },
  {
    id: "goalkeeper",
    name: "Goalkeeper",
    description: "Bright orange makes the keeper easy to spot in a crowded box.",
    width: 351,
    centre: 1245,
  },
  {
    id: "coaches",
    name: "Coaches",
    description: "Midnight navy and white for the coaching team.",
    width: 385,
    centre: 1615,
  },
  {
    id: "training",
    name: "Training",
    description: "Sky blue for practice on the pitch.",
    width: 362,
    centre: 1983,
  },
];

export const ABOUT_CONTENT = {
  label: "About us · Lagos",
  heading: "Every touch counts.",
  lead: "A child takes a first touch, looks up and sees a teammate in space. It lasts a second. Learning to make that decision takes practice.",
  intro:
    "Fortune Football Academy began in Lagos in 2020. We bring young footballers together to learn the game, build confidence and experience competition. Children can start with the fundamentals or work towards a more demanding programme as their game develops.",
  mission: {
    title: "Our mission",
    body: "Help young footballers grow in skill, confidence and character through regular coaching, mentorship and competitive play.",
  },
  vision: {
    title: "Our vision",
    body: "We want young players in Lagos to grow into thoughtful teammates and confident competitors who can take their game as far as their talent and commitment allow.",
  },
  values: [
    { name: "Discipline", detail: "Come prepared. Practise the simple things until they become habits." },
    { name: "Resilience", detail: "Learn from the last touch and stay ready for the next one." },
    { name: "Responsibility", detail: "Own your decisions and take an active part in your development." },
    { name: "Teamwork", detail: "Make the run that gives a teammate another option." },
    { name: "Respect", detail: "Treat teammates, opponents, coaches and officials well, whatever the score." },
  ],
  expectations: [
    {
      title: "A starting point that fits",
      body: "Beginners can join Foundation without a trial. Players ready for more intensive training can apply for a coach assessment.",
    },
    {
      title: "Feedback players can use",
      body: "Coaches record what they see in training and give players specific skills to practise.",
    },
    {
      title: "A chance to put learning into play",
      body: "Players use their skills in team sessions and matches. Competition opportunities depend on the programme and selection.",
    },
  ],
  journey: [
    { year: "2020", event: "Fortune Football Academy began in Lagos." },
    { year: "2021", event: "A long-term pitch arrangement with a private school supported regular training." },
    { year: "2022", event: "The academy ran a summer football project in Abuja." },
    { year: "2024", event: "The academy launched Fortune Tournaments." },
  ],
} as const;

export const PROGRAMMES_CONTENT = {
  label: "Programme guide · Lagos",
  heading: "Find the right programme.",
  intro:
    "Think about what your child enjoys on the pitch and what they want to learn next. Here’s how the two programmes work.",
  foundation: {
    title: "Foundation",
    eligibility: "Open enrolment · No trial required",
    priceLabel: "₦20,000 registration",
    body: "For players building their confidence with the ball. Children practise passing, receiving, positioning and playing as a team. They can join without an assessment.",
    scheduleNote:
      "Ask about training two or three days a week. We’ll help you check the current timetable and group before you commit.",
    highlights: [
      "Open enrolment with no qualifying trial",
      "Core ball control, passing and team positioning",
      "Ask about two or three training days per week",
    ],
    ctaLabel: "Choose Foundation",
    ctaHref: "/enquire?programme=foundation",
  },
  tdp: {
    title: "Talent Development Programme",
    eligibility: "Qualifying coach assessment required",
    priceLabel: "₦20,000 registration",
    body: "A selective 12-month programme for players ready to train and compete at a higher level. Coaches assess football fundamentals, decision-making and character. Applying does not guarantee admission.",
    tiersNote:
      "Ask us to compare Squad, Starting XI and Elite Track for match opportunities, coaching support, feedback and kit.",
    phases: [
      {
        id: "m1-3",
        title: "Months 1 to 3 · Ball control",
        body: "Receive the ball on the move, protect it from a defender and use a first touch to open up the next pass.",
      },
      {
        id: "m4-6",
        title: "Months 4 to 6 · Reading play",
        body: "Study positioning, movement and team tactics. Learn when to hold a position and when to make a run.",
      },
      {
        id: "m7-9",
        title: "Months 7 to 9 · Match fitness",
        body: "Build strength, speed and mobility. Practise sustaining effort through a match.",
      },
      {
        id: "m10-12",
        title: "Months 10 to 12 · Competition",
        body: "Apply those skills in competitive play. Tournament, scouting and showcase opportunities depend on the plan and selection.",
      },
    ],
    ctaLabel: "Ask about Talent Development",
    ctaHref: "/enquire?programme=tdp",
  },
  comparison: [
    { feature: "Starting point", foundation: "Learning core skills", tdp: "Preparing for more competitive play" },
    { feature: "Admission", foundation: "Open enrolment", tdp: "Qualifying coach assessment" },
    { feature: "Training", foundation: "Group practice and match play", tdp: "Four phases over 12 months" },
    {
      feature: "Planning",
      foundation: "Ask about two or three training days",
      tdp: "Ask about the training calendar for your group",
    },
    {
      feature: "Membership",
      foundation: "Ask about monthly and term options",
      tdp: "Compare Squad, Starting XI and Elite Track",
    },
  ],
  fees: {
    heading: "Fees and membership",
    body: "Registration costs ₦20,000 per child. Membership is separate. Before you pay, ask for the full cost, the training schedule, kit requirements and any instalment dates.",
    tdpBody:
      "Considering TDP? Ask us to compare Squad, Starting XI and Elite Track for match opportunities, coaching support, feedback and kit. If you choose instalments, check the total across all payments as well as each due date.",
  },
} as const;

export const COACHES_CONTENT = {
  label: "Coaching at Fortune",
  heading: "The people behind every player.",
  intro:
    "A coach can spot a good decision even when the pass goes astray. Our coaches watch how players move, communicate and respond to pressure. They use those observations to decide what to work on next.",
  pillars: [
    { title: "On the ball", body: "Practise a first touch, a change of direction or a pass with the right weight." },
    { title: "Away from the ball", body: "Find space, support a teammate and recognise when to track back." },
    {
      title: "After the session",
      body: "Coaches keep notes on player development. Ask which skill your child can practise before the next session.",
    },
  ],
} as const;

export const FACILITIES_CONTENT = {
  label: "On the pitch · Lagos",
  heading: "Plan your visit to training in Lagos.",
  intro:
    "Before you set out, confirm the training venue, arrival time and meeting point for the session you’d like to visit. Ask where to meet the team when you arrive.",
  checklist: [
    { title: "The pitch", body: "Confirm the playing surface and the footwear your child will need." },
    { title: "Getting there", body: "Ask for the current map pin, entrance, parking and step-free access details." },
    {
      title: "During training",
      body: "Ask whether parents can stay to watch and where visitors should sit or stand.",
    },
    {
      title: "Facilities",
      body: "Check water, toilet, changing and first-aid arrangements if these affect your visit.",
    },
  ],
} as const;

export const FAQS: FaqItem[] = [
  {
    id: "cost",
    category: "Getting started",
    question: "How much does registration cost?",
    answer:
      "Registration costs ₦20,000 per child. It gives you access to onboarding. You pay for membership separately. You can send an enquiry without paying.",
    featuredOnHome: true,
  },
  {
    id: "beginner",
    category: "Getting started",
    question: "Can a first-time player join?",
    answer: "Yes. Foundation welcomes beginners without an assessment.",
    featuredOnHome: true,
  },
  {
    id: "ages",
    category: "Getting started",
    question: "Which ages can join Talent Development?",
    answer:
      "Our team will confirm the current age group and admission requirements when they speak with you. You don’t need to enter your child’s date of birth on the enquiry form.",
  },
  {
    id: "assessment",
    category: "Getting started",
    question: "What happens at a Talent Development assessment?",
    answer:
      "Staff arrange a Saturday appointment with a coach. The coach looks at football skills, decisions during play and how your child responds to coaching. If Foundation would suit your child better, the coach can recommend that route.",
    featuredOnHome: true,
  },
  {
    id: "assessment-fee",
    category: "Getting started",
    question: "Is there an assessment fee?",
    answer:
      "Ask for an itemised cost before your appointment. The ₦20,000 charge covers registration. Check separately whether any assessment charge applies.",
  },
  {
    id: "reschedule",
    category: "Getting started",
    question: "Can we change an assessment appointment?",
    answer:
      "You can reschedule at least 24 hours before the appointment. If there’s less time, contact the academy for help.",
  },
  {
    id: "try-session",
    category: "Getting started",
    question: "Can my child try a session first?",
    answer:
      "Ask the academy about a visit before travelling. Foundation needs no trial. A TDP assessment is a separate appointment for admission.",
  },
  {
    id: "girls-boys",
    category: "Getting started",
    question: "Can girls and boys join?",
    answer:
      "Tell us which programme interests your family. The team will confirm the available groups and entry requirements for your child.",
  },
  {
    id: "location",
    category: "Training and visits",
    question: "Where and when do players train?",
    answer:
      "Training takes place in Lagos. Confirm the pitch, assigned days and session time with the team before you travel.",
    actionLabel: "Ask about training",
    actionHref: "/enquire?topic=visit",
    featuredOnHome: true,
  },
  {
    id: "change-days",
    category: "Training and visits",
    question: "Can I change my child’s training days?",
    answer:
      "Ask the team to review your preferred days. Keep the existing schedule until the academy confirms a change. A missed session does not automatically move to another day.",
  },
  {
    id: "bring",
    category: "Training and visits",
    question: "What should my child bring to the first session?",
    answer:
      "We suggest a labelled water bottle, shin guards, comfortable training clothes and footwear suited to the pitch. Check the kit instructions and meeting point before leaving home.",
  },
  {
    id: "kit-compulsory",
    category: "Training and visits",
    question: "Is an academy kit compulsory?",
    answer:
      "Check what your child needs to wear for training and matches before buying anything. Requirements can differ by programme.",
  },
  {
    id: "kit-cost",
    category: "Training and visits",
    question: "How much does a kit cost?",
    answer:
      "Ask for the current itemised price and check which items your membership includes before ordering.",
  },
  {
    id: "watch",
    category: "Training and visits",
    question: "Can I watch my child train?",
    answer:
      "Please confirm visitor arrangements with the team before the session. Ask where parents can wait or watch.",
  },
  {
    id: "rain",
    category: "Training and visits",
    question: "What happens if it rains?",
    answer:
      "Check for an academy update before travelling. Rain alone does not confirm a cancellation. If the academy cancels a session, it does not count towards the attendance allowance after membership expiry.",
  },
  {
    id: "siblings-enquire",
    category: "Membership and payments",
    question: "Can I enquire for siblings together?",
    answer:
      "Yes. Mention that you’re asking about siblings. Leave their personal details for onboarding. We manage each child’s registration, membership and renewal date separately.",
    featuredOnHome: true,
  },
  {
    id: "siblings-discount",
    category: "Membership and payments",
    question: "Can siblings receive a discount?",
    answer:
      "Ask for an itemised family quote. Check whether a discount appears on the quote before paying.",
  },
  {
    id: "pay-together",
    category: "Membership and payments",
    question: "Can I pay for two children together?",
    answer:
      "You can pay together where the payment link lists both children’s charges. Check each line before paying through Paystack.",
  },
  {
    id: "instalments",
    category: "Membership and payments",
    question: "Can I pay in instalments?",
    answer:
      "Ask which TDP plans currently offer instalments. Check the total and due dates before choosing. Instalments do not shorten the 12-month programme.",
  },
  {
    id: "refunds",
    category: "Membership and payments",
    question: "Do you offer refunds?",
    answer:
      "The academy does not offer routine refunds. If you paid twice or paid the wrong amount, ask the finance team to review the payment. Keep your receipt and use a private support channel.",
  },
  {
    id: "dashboard",
    category: "Membership and payments",
    question: "When will I get dashboard access?",
    answer:
      "After the academy verifies your registration payment, follow the invitation in your email to complete account setup. Registration lets you complete onboarding. Membership payment unlocks the relevant member features.",
    featuredOnHome: true,
  },
  {
    id: "receipt",
    category: "Membership and payments",
    question: "How do I get my receipt?",
    answer:
      "Check the email used for payment. If you need help locating a receipt, contact the finance team privately. Keep payment references out of the public enquiry form.",
  },
  {
    id: "expiry",
    category: "Membership and payments",
    question: "When does my child’s membership expire?",
    answer:
      "Check the individual child’s membership record in your guardian account. Siblings can have different renewal dates. Ask staff privately if you need help checking an account.",
  },
];

export const ENQUIRY_TOPICS: Record<string, string> = {
  fees: "Please send the current membership fees, instalment options and kit costs.",
  visit:
    "I’d like to visit a training session in Lagos. Could you confirm a suitable date, the pitch location, directions and whether parents can watch?",
};
