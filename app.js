// ==========================================
//   ENTRESKILL HUB - CENTRAL CLIENT LOGIC
// ==========================================

// Global Application State
let state = {
  currentUser: {
    name: "Rakesh Kumar",
    email: "aspiring@entreskill.com",
    role: "user", // "user" | "mentor" | "admin"
    skills: ["Baking", "Cooking", "Food Preparation"],
    interests: ["Food Service", "Product Sales"],
    xp: 350,
    streak: 5,
    badges: ["First Milestone", "Idea Explorer", "Resource Reader"],
    bookmarkedIdeas: [2] // Saved 'Organic Bakery' idea by default
  },
  activeView: "dashboard",
  sidebarCollapsed: false,
  selectedLoginRole: "user",
  currentWizardStep: 1,
  wizardData: {
    skills: [],
    interests: [],
    location: "",
    budget: "medium",
    time: "full"
  },
  activeBookingMentor: null,
  activeRoadmap: {
    title: "Organic Bakery Startup",
    ideaId: 2,
    progress: 40,
    phases: [
      {
        id: "phase1",
        title: "Phase 1 — Validate Your Idea (Week 1–2)",
        milestone: "Completed Idea Validation Worksheet",
        duration: "Week 1-2",
        status: "completed",
        tasks: [
          { text: "Define your unique value proposition (UVP)", checked: true },
          { text: "Research local bakery demand & competitor pricing", checked: true },
          { text: "Conduct 5 informal customer interviews with neighbors", checked: true }
        ]
      },
      {
        id: "phase2",
        title: "Phase 2 — Build Your Foundation (Week 3–6)",
        milestone: "Business Setup Checklist Completed",
        duration: "Week 3-6",
        status: "active",
        tasks: [
          { text: "List required kitchen tools, equipment & ingredient cost estimates", checked: true },
          { text: "Identify skill gaps and read 'Baking Standards' guide", checked: false },
          { text: "Choose business structure (sole proprietorship vs partnership)", checked: false }
        ]
      },
      {
        id: "phase3",
        title: "Phase 3 — Get Legal & Official (Week 7–10)",
        milestone: "Business Legally Registered",
        duration: "Week 7-10",
        status: "pending",
        tasks: [
          { text: "Register business name with local municipal authority", checked: false },
          { text: "Obtain Food Safety license (FSSAI license)", checked: false },
          { text: "Open a dedicated business bank account", checked: false }
        ]
      },
      {
        id: "phase4",
        title: "Phase 4 — Launch & Acquire Customers (Week 11–16)",
        milestone: "First Revenue Achieved",
        duration: "Week 11-16",
        status: "pending",
        tasks: [
          { text: "Create Google My Business profile & WhatsApp business catalog", checked: false },
          { text: "Deploy WhatsApp/local referral marketing deals", checked: false },
          { text: "Close first 3 catering orders", checked: false }
        ]
      },
      {
        id: "phase5",
        title: "Phase 5 — Optimize & Scale (Month 5+)",
        milestone: "Sustainable Monthly Revenue Reached",
        duration: "Month 5+",
        status: "pending",
        tasks: [
          { text: "Track monthly expenses, ingredient costs & net profits", checked: false },
          { text: "Gather and act on initial customer feedback surveys", checked: false },
          { text: "Explore hired helpers or local distribution partners", checked: false }
        ]
      }
    ]
  }
};

// --- STATIC DATABASE LISTS ---
const SKILLS_DATABASE = [
  "Baking", "Cooking", "Food Preparation", "Tailoring", "Sewing & Embroidery",
  "Handicrafts", "Pottery", "Weaving", "Graphic Design", "Coding",
  "Web Development", "Content Writing", "Photography", "Digital Marketing",
  "Tutoring & Teaching", "Electrical Repair", "Plumbing", "Carpentry",
  "Mobile Repair", "Beauty & Makeup Artistry", "Organic Farming", "Gardening"
];

const INTERESTS_DATABASE = [
  { id: "food", title: "🍔 Food & Catering", desc: "Bakery, tiffin services, food trucks, cloud kitchens." },
  { id: "crafts", title: "🎨 Arts, Crafts & Tailoring", desc: "Handmade decor, tailoring boutiques, knitted products." },
  { id: "digital", title: "💻 Digital Services", desc: "Freelance design, development, writing, translation." },
  { id: "repair", title: "🛠️ Trade & Repair Services", desc: "Appliance repair, plumbing, tutoring, photography." },
  { id: "agri", title: "🌱 Agriculture & Gardening", desc: "Organic farming, plant nurseries, mushroom cultivation." }
];

const BUSINESS_IDEAS_DATABASE = [
  {
    id: 1,
    title: "Home Boutique & Tailoring Service",
    category: "crafts",
    difficulty: "easy",
    cost: "low",
    costStr: "₹8,000",
    skills: ["Tailoring", "Sewing & Embroidery"],
    match: 85,
    desc: "Launch a custom garment tailoring and embroidery service right from your home. Caters to neighborhood apparel fitting, special occasions, and school uniforms."
  },
  {
    id: 2,
    title: "Organic Bakery & Custom Cakes",
    category: "food",
    difficulty: "medium",
    cost: "medium",
    costStr: "₹15,000",
    skills: ["Baking", "Food Preparation"],
    match: 100,
    desc: "Bake healthy, organic cakes, cookies, and breads for birthdays and health-conscious clients in local residential colonies."
  },
  {
    id: 3,
    title: "Freelance Graphic Design Studio",
    category: "digital",
    difficulty: "medium",
    cost: "medium",
    costStr: "₹25,000",
    skills: ["Graphic Design"],
    match: 65,
    desc: "Provide branding, logos, social media posters, and flyer designs for local retail shops and businesses trying to build digital presence."
  },
  {
    id: 4,
    title: "Local Mobile & Appliance Repair Trade",
    category: "repair",
    difficulty: "medium",
    cost: "low",
    costStr: "₹5,000",
    skills: ["Mobile Repair", "Electrical Repair"],
    match: 40,
    desc: "Setup a rapid service for fixing mobile displays, charging ports, and minor household electric appliances."
  },
  {
    id: 5,
    title: "Mushroom Cultivation & Organic Farm",
    category: "agri",
    difficulty: "easy",
    cost: "medium",
    costStr: "₹12,000",
    skills: ["Organic Farming", "Gardening"],
    match: 50,
    desc: "Cultivate high-yield oyster or button mushrooms in a temperature-controlled indoor dark room. Sells fast to local vegetable vendors."
  },
  {
    id: 6,
    title: "Tiffin Service & Home Catering",
    category: "food",
    difficulty: "easy",
    cost: "low",
    costStr: "₹6,000",
    skills: ["Cooking", "Food Preparation"],
    match: 90,
    desc: "Deliver fresh, home-cooked daily meals (lunch and dinner boxes) to corporate workers, students, and elders in your neighborhood."
  },
  {
    id: 7,
    title: "Handmade Soap & Cosmetics Artisan",
    category: "crafts",
    difficulty: "easy",
    cost: "low",
    costStr: "₹9,000",
    skills: ["Handicrafts", "Food Preparation"],
    match: 70,
    desc: "Create eco-friendly, organic herbal soaps, body scrubs, and bath bombs using natural essential oils. Great for selling in local craft fairs and online."
  },
  {
    id: 8,
    title: "Kids Tutoring & Coaching Academy",
    category: "repair",
    difficulty: "easy",
    cost: "low",
    costStr: "₹3,000",
    skills: ["Tutoring & Teaching"],
    match: 80,
    desc: "Start a home-based learning academy for elementary and middle school students. Focuses on regional languages, math homework support, and science projects."
  },
  {
    id: 9,
    title: "Professional Event & Portrait Photography",
    category: "repair",
    difficulty: "hard",
    cost: "high",
    costStr: "₹60,000",
    skills: ["Photography"],
    match: 50,
    desc: "Capture weddings, local shop launches, and catalog portraits. Requires a professional DSLR camera, lenses, and photo editing software."
  },
  {
    id: 10,
    title: "Social Media Management Agency",
    category: "digital",
    difficulty: "medium",
    cost: "low",
    costStr: "₹4,000",
    skills: ["Digital Marketing", "Content Writing"],
    match: 75,
    desc: "Help local restaurants, gyms, and retail outlets write captions, schedule posts, and design basic layout assets on Instagram and Facebook."
  },
  {
    id: 11,
    title: "Home Salon & Beauty Parlor",
    category: "crafts",
    difficulty: "medium",
    cost: "medium",
    costStr: "₹18,000",
    skills: ["Beauty & Makeup Artistry"],
    match: 85,
    desc: "Provide bridal makeup, facials, hair coloring, and nail art styling from a dedicated room in your house or as a direct home visit service."
  },
  {
    id: 12,
    title: "Terrace Garden Setup & Care Services",
    category: "agri",
    difficulty: "easy",
    cost: "low",
    costStr: "₹7,000",
    skills: ["Gardening", "Organic Farming"],
    match: 90,
    desc: "Help urban house owners setup organic vegetable planters, drip irrigation kits, and decorative flower beds on their roofs and balconies."
  },
  {
    id: 13,
    title: "Clay Pottery & Tableware Studio",
    category: "crafts",
    difficulty: "medium",
    cost: "medium",
    costStr: "₹10,000",
    skills: ["Pottery", "Handicrafts"],
    match: 95,
    desc: "Design and bake terracotta cups, tea sets, and plant pots. Distribute to high-end lifestyle stores or sell through social media channels."
  },
  {
    id: 14,
    title: "Home Electrical & Plumbing Maintenance",
    category: "repair",
    difficulty: "easy",
    cost: "low",
    costStr: "₹6,000",
    skills: ["Electrical Repair", "Plumbing"],
    match: 80,
    desc: "A mobile emergency agency for fixing water leaks, installing kitchen chimneys, repairing switchboards, and handling basic household wiring."
  },
  {
    id: 15,
    title: "Content Translation & Copywriting Unit",
    category: "digital",
    difficulty: "easy",
    cost: "low",
    costStr: "₹2,000",
    skills: ["Content Writing", "Tutoring & Teaching"],
    match: 70,
    desc: "Write blogs, translate brochures into regional languages, and write SEO copy for local businesses and advertising agencies."
  },
  {
    id: 16,
    title: "Handloomed Apparel & Weaving Boutique",
    category: "crafts",
    difficulty: "hard",
    cost: "high",
    costStr: "₹55,000",
    skills: ["Weaving", "Handicrafts"],
    match: 85,
    desc: "Set up a handloom workshop to design and weave premium heritage sarees, stoles, and cotton bed sheets. Direct-to-consumer online store model."
  },
  {
    id: 17,
    title: "Homemade Spices & Pickle Processing",
    category: "food",
    difficulty: "easy",
    cost: "low",
    costStr: "₹4,000",
    skills: ["Cooking", "Food Preparation"],
    match: 90,
    desc: "Dehydrate, grind, and package chemical-free regional spices and traditional mango/lemon pickles. Sells under a custom home brand name."
  }
];

const RESOURCES_DATABASE = [
  {
    id: 1,
    title: "How to Calculate Startup Costs for Micro-Businesses",
    type: "article",
    category: "business",
    duration: "6 min read",
    completed: false,
    desc: "Learn to separate personal finances, compute capital costs (ovens, sewing machines) and operational costs (flour, fabric)."
  },
  {
    id: 2,
    title: "FSSAI Food License: Step-by-Step Registration Guide",
    type: "video",
    category: "food",
    duration: "12 min video",
    completed: false,
    desc: "A complete video walkthrough showing how to apply online for a micro-enterprise FSSAI food registration for ₹100/year."
  },
  {
    id: 3,
    title: "Marketing Your Service on WhatsApp Business",
    type: "article",
    category: "marketing",
    duration: "8 min read",
    completed: false,
    desc: "Tips on setting up WhatsApp catalog links, broadcasts, automated greeting templates, and collecting Google reviews."
  },
  {
    id: 4,
    title: "Idea Validation Worksheet PDF",
    type: "checklist",
    category: "business",
    duration: "Downloadable PDF",
    completed: false,
    desc: "Printable worksheet with 10 questions to ask 5 potential customers before purchasing inventory."
  },
  {
    id: 5,
    title: "GST Basics for Small Traders and Shops",
    type: "article",
    category: "finance",
    duration: "10 min read",
    completed: false,
    desc: "Understand the threshold exemptions for Goods and Services Tax registration and composite schemes for small stores."
  },
  {
    id: 6,
    title: "Udyam Registration (MSME) Step-by-Step Guide",
    type: "video",
    category: "finance",
    duration: "15 min video",
    completed: false,
    desc: "Video tutorial guiding you through the free Aadhaar-linked central MSME certificate portal for government scheme eligibility."
  },
  {
    id: 7,
    title: "Pricing Strategy: Markups, Margins and Profits",
    type: "article",
    category: "finance",
    duration: "8 min read",
    completed: false,
    desc: "How to price your goods so you always cover cost of labor, raw materials, overheads, and maintain a 30%+ profit margin."
  },
  {
    id: 8,
    title: "Designing High-Converting Digital Menus & Pamphlets",
    type: "video",
    category: "marketing",
    duration: "11 min video",
    completed: false,
    desc: "A quick tutorial using free online design tools (like Canva) to format menus, price lists, and launch announcements."
  },
  {
    id: 9,
    title: "Sourcing Fabric and Materials Wholesale",
    type: "article",
    category: "crafts",
    duration: "7 min read",
    completed: false,
    desc: "How to connect with wholesale hubs, negotiate minimal order quantities, and sample fabrics to avoid costly mistakes."
  },
  {
    id: 10,
    title: "Basic Bookkeeping: Cash Flow Tracking sheet",
    type: "checklist",
    category: "finance",
    duration: "Downloadable PDF",
    completed: false,
    desc: "A simple printable ledger sheet to track every single daily cash-in and cash-out transaction to check monthly profits."
  },
  {
    id: 11,
    title: "Food Packaging: Keeping Products Fresh & Healthy",
    type: "article",
    category: "food",
    duration: "9 min read",
    completed: false,
    desc: "Guide to food-grade packaging materials, vacuum sealing, eco-friendly cardboard boxes, and labelling guidelines."
  },
  {
    id: 12,
    title: "Social Media Branding: Crafting Your Instagram Page",
    type: "video",
    category: "marketing",
    duration: "14 min video",
    completed: false,
    desc: "Step-by-step setup of your business profile, crafting a bio, using high-quality product images, and editing video reels."
  },
  {
    id: 13,
    title: "Setting Up a Home Studio: Equipment on a Budget",
    type: "article",
    category: "photography",
    duration: "12 min read",
    completed: false,
    desc: "How to position lighting, build custom background boards, and shoot product photography using standard smartphones."
  },
  {
    id: 14,
    title: "Customer Interview Guide: 10 Questions to Ask",
    type: "checklist",
    category: "marketing",
    duration: "Downloadable PDF",
    completed: false,
    desc: "Questions designed to uncover what customers are currently paying for, their pain points, and what they would pay you to solve."
  },
  {
    id: 15,
    title: "Micro-Finance and MUDRA Loan Application Guide",
    type: "article",
    category: "finance",
    duration: "9 min read",
    completed: false,
    desc: "Everything you need to know to prepare a business project report and apply for bank loans under the central MUDRA scheme."
  },
  {
    id: 16,
    title: "Basic Sewing Machine Maintenance Guide",
    type: "video",
    category: "crafts",
    duration: "10 min video",
    completed: false,
    desc: "Keep your sewing machine running smoothly: oiling gears, cleaning lint, setting tension, and fixing simple jams yourself."
  },
  {
    id: 17,
    title: "Mushroom Farming: Temperature & Humidity Control",
    type: "article",
    category: "agri",
    duration: "11 min read",
    completed: false,
    desc: "Detailed guide on growing oyster mushrooms: managing humidity levels, lighting schedules, and harvesting stages."
  },
  {
    id: 18,
    title: "Tutoring 101: Creating Lesson Plans that Sell",
    type: "checklist",
    category: "teaching",
    duration: "Downloadable PDF",
    completed: false,
    desc: "Worksheet template to map out curriculum stages, time lengths, mock tests, and parent reporting templates."
  },
  {
    id: 19,
    title: "Salon Sanitization & Safety Standards Checklist",
    type: "checklist",
    category: "beauty",
    duration: "Downloadable PDF",
    completed: false,
    desc: "A daily inspection sheet for sterilizing combs, scissors, washing sheets, sanitizing chairs, and makeup brush care."
  },
  {
    id: 20,
    title: "Freelancing Contracts: Draft Your First Service Agreement",
    type: "article",
    category: "digital",
    duration: "8 min read",
    completed: false,
    desc: "Protect your work and ensure timely payments. Clear guide to scoping revisions, milestone payments, and copyrights."
  },
  {
    id: 21,
    title: "Local SEO: Setting up Google My Business",
    type: "video",
    category: "marketing",
    duration: "15 min video",
    completed: false,
    desc: "Video tutorial on verifying your address, adding phone numbers, photo uploads, business hours, and sharing review links."
  }
];

const ARTICLE_CONTENT_DB = {
  1: [
    `<h4>1. Capital Expenditure (CapEx) — Asset Acquisition</h4>
    <p>Capital Expenditures represent the initial, one-time investments required to acquire fixed physical assets that are used repeatedly to manufacture products or deliver services. These assets are not sold directly to the customer but are essential for operations. When auditing CapEx, seek high-efficiency, durable equipment, and explore verified second-hand marketplaces to keep initial outflows low:</p>
    <ul>
      <li><strong>Food & Bakery Trade:</strong> Commercial OTG ovens (minimum 60L capacity for batch consistency), heavy-duty planetary mixers (to avoid motor burnout during dough cycles), stainless steel prep tables (which comply with FSSAI hygiene standards), commercial baking tins, and temperature probes. *Estimated Base CapEx: ₹18,000 - ₹25,000.*</li>
      <li><strong>Tailoring & Craft Boutique:</strong> Motorized industrial sewing machines (such as Singer or Jack brands that handle heavy fabrics like denim and canvas), overlock edge-stitching machines, custom pattern-cutting boards, rotary blades, steam-irons, and dress forms. *Estimated Base CapEx: ₹15,000 - ₹22,000.*</li>
      <li><strong>Digital Services:</strong> Multi-core processor laptop, ergonomic seating, high-speed router backups, and graphic input drawing tablets. *Estimated Base CapEx: ₹35,000 - ₹50,000.*</li>
    </ul>
    <p><strong>Separation of personal & business finances:</strong> Never mix household accounts with business purchases. Mixing personal and business cash makes it impossible to assess if you are making a real profit. Open a separate wallet or bank account from day one to log CapEx receipts.</p>`,
    `<h4>2. Operational Expenditure (OpEx) — The Running Cost</h4>
    <p>Operational Expenditures are the recurring monthly costs required to maintain day-to-day business operations. Even if you sell zero units in a particular week, these costs must be paid. OpEx is categorized into two subsets: fixed overheads and variable unit costs.</p>
    <ul>
      <li><strong>Fixed Overheads:</strong> Household utility adjustments (electricity surcharges for commercial heating, gas tank refills), local marketing fees (Flyer printouts, business catalog hosting subscriptions), and transportation expenses for material pickups.</li>
      <li><strong>Variable Inventory Costs (Base Material Stock):</strong> The bulk raw ingredients or fabric rolls required to fulfill initial orders. For bakeries, this includes commercial-grade flour sacks, premium butter blocks, chocolate buttons, and packaging boxes. Always stock enough raw materials to cover at least your first 3 weeks of maximum projected output to insulate against supplier delays.</li>
    </ul>
    <h4>3. Computing the Cash Runway: The 3-Month Rule</h4>
    <p>A cash runway is the amount of time your business can continue operating at a loss before running out of funds. For a micro-enterprise, a <strong>90-day cash buffer</strong> is the absolute baseline safety margin. Do not reinvest every rupee of early revenue back into scaling; keep your operational buffer intact.</p>
    <p><strong>The Core Runway Equation:</strong></p>
    <p style="background-color: var(--background); padding: 12px; border-radius: var(--radius-md); font-family: monospace; font-size: 14px; text-align: center; border: 1px solid var(--border-color); color: var(--text-primary);">
      Total Launch Capital Required = Initial CapEx + (3 × Monthly OpEx)
    </p>
    <p><strong>Case Study: Launching 'Priya's Designer Blouses' Boutique</strong></p>
    <p>Let's run a realistic calculation using standard Indian micro-business numbers:</p>
    <ol>
      <li><strong>CapEx (One-time):</strong> Industrial Sewing Machine (₹12,000) + Steam Press (₹2,500) + Cutting Table & Scissors (₹1,500) = <strong>₹16,000</strong>.</li>
      <li><strong>Monthly OpEx:</strong> Electricity allocation (₹1,000) + Thread/Elastic bulk stocks (₹800) + 10-meter fabric buffer (₹2,500) + Pamphlets/WhatsApp marketing (₹700) = <strong>₹5,000 / month</strong>.</li>
      <li><strong>Total Startup Capital Required:</strong> ₹16,000 + (3 × ₹5,000) = <strong>₹31,000</strong>.</li>
    </ol>
    <p>If Priya launches with only ₹20,000, she will be unable to purchase raw materials or pay utilities by week 4 if customer orders take a month to stabilize. Launching with the full ₹31,000 secures her peace of mind.</p>`
  ],
  3: [
    `<h4>1. Crafting Your Digital Storefront Profile</h4>
    <p>In emerging consumer markets, traditional marketing models are frequently too expensive or complex for micro-businesses. Instead, the modern standard is <strong>Conversational Commerce</strong>—selling directly to customers through chat apps. With over 400 million active users in India alone, WhatsApp is the most direct, high-trust sales funnel available. However, using a standard personal WhatsApp account leads to mixed personal/business chats, missing orders, and a lack of professional presentation.</p>
    <p>Your WhatsApp profile is the first impression a customer has of your brand. Optimize these three key elements immediately:</p>
    <ul>
      <li><strong>The Profile Image:</strong> Avoid personal selfies. Use a clean, circular logo or a high-contrast image of your hero product (e.g., a beautifully decorated cake or a styled dress). Ensure the image is legible even when scaled down to a small chat icon.</li>
      <li><strong>The Bio & Description:</strong> Write a concise, action-oriented value statement. Specify your location and service area. *Example: "Fresh home-baked cakes & muffins in Nagpur East. Hand-delivered. Order 24 hours in advance."*</li>
      <li><strong>Set Business Hours:</strong> Configure your exact working hours. This manages expectations and automatically triggers "Away" messages when customers text you late at night.</li>
    </ul>`,
    `<h4>2. Setting Up the Product Catalog (Your 24/7 Menu)</h4>
    <p>The Catalog feature allows customers to browse your products, prices, and descriptions directly inside the chat interface without visiting external websites. This reduces friction and increases checkouts:</p>
    <ol>
      <li><strong>High-Quality Images:</strong> Upload 2-3 images per product. Shoot in natural daylight against clean, neutral backgrounds (like light wood or plain white paper boards).</li>
      <li><strong>Item Name & Clear Pricing:</strong> Label clearly, e.g., *"Custom Chocolate Truffle Cake (1 Kg)"* with the exact price *₹650*.</li>
      <li><strong>Item Link:</strong> If you use a payment gateway or booking page, paste the direct payment link in this field to enable self-service checkouts.</li>
    </ol>
    <h4>3. Automation Hacks: Quick Replies and Auto-Greetings</h4>
    <p>As your business grows, you will receive the same questions repeatedly: *"What is your price list?"*, *"Where are you located?"*, *"How do I pay?"*. Repetitive manual typing wastes hours. Set up these automation shortcuts:</p>
    <ul>
      <li><strong>Quick Replies:</strong> Create keyboard shortcuts. For instance, typing <code>/price</code> instantly expands into a formatted text listing your entire catalog menu. Typing <code>/bank</code> expands into your UPI ID and bank transfer details.</li>
      <li><strong>Greeting Message:</strong> Set an automated greeting that triggers when a customer messages you for the first time. *Example: "Hello! Welcome to EntreSkill Bakery. 🍰 Click here to browse our fresh menu catalog: [Link]. What celebration can we bake for you today?"*</li>
      <li><strong>Away Message:</strong> Prevent demotivation by letting customers know when you are closed. *Example: "Hi! Thanks for reaching out. We are currently closed for the day. Our baking hours are 9 AM - 7 PM. We will respond to your message first thing tomorrow morning!"*</li>
    </ul>`
  ],
  5: [
    `<h4>1. Understanding GST Threshold Exemptions (Do you need to register?)</h4>
    <p>Among Indian micro-entrepreneurs, "GST" (Goods and Services Tax) is often a source of intense anxiety and confusion. Many aspiring founders believe that any commercial sale requires immediate tax registration, leading to fears of legal penalties, audits, and expensive monthly accountant retainer fees. Consequently, many skilled creators remain in the informal, unrecorded shadow economy, limiting their ability to sell to corporate clients or register on major e-commerce platforms.</p>
    <p>In reality, the Indian tax framework provides massive, legally protected exemptions specifically designed to protect small, local setups from compliance burdens. The Government of India exempts small service providers and traders from registering under GST based on their annual turnover. If your yearly gross sales fall below these limits, you are <strong>legally exempt</strong> from collecting tax or filing returns:</p>
    <ul>
      <li><strong>Service Providers (Tutors, Designers, Beauticians, Plumbers):</strong> Exempt from registration if annual turnover is below <strong>₹20 Lakhs</strong> (₹10 Lakhs in Special Category North-Eastern states).</li>
      <li><strong>Goods Traders and Manufacturers (Bakers, Boutique owners, Craftsmen):</strong> Exempt from registration if annual turnover is below <strong>₹40 Lakhs</strong> (₹20 Lakhs in Special Category states).</li>
    </ul>`,
    `<h4>2. Composition Scheme & Input Tax Credit (ITC)</h4>
    <p>If you must register for GST (due to e-commerce, inter-state sales, or corporate clients), <strong>do not register as a Regular Taxpayer</strong>. Instead, opt for the <strong>GST Composition Scheme</strong>. This is a simplified compliance portal built for micro-enterprises:</p>
    <ul>
      <li><strong>How it works:</strong> Instead of tracking tax rates on every single transaction, you pay a fixed flat percentage of your total turnover as tax.
        <ul>
          <li><strong>Manufacturers & Traders:</strong> Pay just <strong>1%</strong> of total turnover.</li>
          <li><strong>Restaurants & Caterers (without alcohol):</strong> Pay just <strong>5%</strong> of total turnover.</li>
          <li><strong>Service Providers:</strong> Pay just <strong>6%</strong> of total turnover.</li>
        </ul>
      </li>
      <li><strong>Minimum Paperwork:</strong> You only need to file <strong>one quarterly statement (CMP-08)</strong> and <strong>one annual return (GSTR-4)</strong>. You do not need to upload individual purchase or sale invoices every month, saving you thousands of rupees in accountant fees.</li>
    </ul>
    <h4>3. Input Tax Credit (ITC) Explained</h4>
    <p>If you register as a <strong>Regular Taxpayer</strong> (necessary if you sell products across India), you gain access to the <strong>Input Tax Credit</strong> mechanism. ITC allows you to offset the GST you paid on business purchases against the GST you collect on sales.</p>
    <p><em>Example:</em> You sell a customized wedding outfit for ₹10,000, collecting 12% GST (₹1,200) from the client. However, you purchased the raw silk fabric and thread for ₹5,000, paying 12% GST (₹600) to your wholesale supplier. Net GST Payable = ₹1,200 (collected) - ₹600 (paid) = ₹600.</p>`
  ],
  7: [
    `<h4>1. Deconstructing Your Total Unit Cost</h4>
    <p>Pricing is one of the most direct signals of your brand's quality, positioning, and value. Yet, many micro-entrepreneurs approach pricing with hesitation and fear. Out of concern that customers will reject their offerings, founders default to the simplest model: **Cost-Plus Pricing** with tiny markups, or blindly copying whatever local competitors charge. This race to the bottom compresses profit margins to unsustainable levels.</p>
    <p>Before setting a price, you must calculate the exact cost incurred to produce one single unit of your product or service. This is your cost floor—selling below this number means you are losing money on every transaction. Your unit cost consists of three items:</p>
    <ol>
      <li><strong>Direct Materials (COGS):</strong> The physical ingredients or fabrics that go directly into the product. Calculate this down to the gram. For a chocolate cake, measure the cost of the exact weight of flour, chocolate, sugar, gas/electricity consumed, and the cake box.</li>
      <li><strong>Direct Labor:</strong> You must value your own time. If you do not pay yourself an hourly wage, you are running a stressful hobby, not a business. Set a target hourly rate (e.g. ₹150/hour). If a custom dress takes 4 hours of stitching, add ₹600 as direct labor cost.</li>
      <li><strong>Overhead Allocation:</strong> Small indirect costs like transport fuel, phone bills, cleaning supplies, and machinery depreciation. A simple standard is to add a flat 10% on top of your material and labor costs to cover these overhead buffers.</li>
    </ol>`,
    `<h4>2. Markup vs. Margin: The Essential Mathematics</h4>
    <p>Many business owners use the terms "markup" and "margin" interchangeably, which leads to major accounting errors that drain profits. Understand the difference:</p>
    <ul>
      <li><strong>Markup:</strong> The percentage added to your cost price to determine the selling price.
        <p><code>Selling Price = Cost + (Cost × Markup %)</code></p>
      </li>
      <li><strong>Profit Margin:</strong> The percentage of the selling price that is net profit.
        <p><code>Margin % = (Profit / Selling Price) × 100</code></p>
      </li>
    </ul>
    <p>If your unit cost is ₹100 and you apply a <strong>50% markup</strong>, your selling price is ₹150. Your profit is ₹50. However, your profit margin is <strong>not 50%</strong>. It is: <code>(₹50 / ₹150) × 100 = 33.3% Margin</code>.</p>
    <h4>3. Value-Based Pricing: Charging for Quality</h4>
    <p>Instead of matching competitors, shift your positioning toward <strong>Value-Based Pricing</strong>—setting prices based on the perceived value to the customer rather than just your costs. This is highly effective for custom, artisanal, or localized services:</p>
    <ul>
      <li><strong>Highlight Premium Sourcing:</strong> If you use organic ingredients or premium fabrics, state this clearly. Customers are willing to pay a 40% premium for health, safety, and exclusivity.</li>
      <li><strong>Sell the Outcome, Not the Product:</strong> A birthday cake is the centerpiece of a child's celebration. A custom bridal blouse is the bride's confidence. Price accordingly.</li>
      <li><strong>Packaging Excellence:</strong> Wrapping your product in premium kraft paper and attaching handwritten cards costs under ₹10, but allows you to charge ₹100 more by elevating the experience.</li>
    </ul>`
  ],
  9: [
    `<h4>1. Fabric Quality and Evaluating Wholesale Hubs</h4>
    <p>Sourcing is the foundation of any garment or craft business. Finding the right wholesale supplier can lower your cost of goods sold (COGS) by up to 50%, giving you room for healthy profit margins. India has several major wholesale hubs that you should connect with:</p>
    <ul>
      <li><strong>Surat (Gujarat):</strong> The synthetic capital of India, perfect for georgettes, crepes, polyesters, and semi-silk fabrics at unbeatable prices.</li>
      <li><strong>Ahmedabad (Gujarat):</strong> The cotton capital, famous for high-quality denim, pure cotton rolls, and canvas fabrics.</li>
      <li><strong>Delhi (NCR - Gandhinagar/Lajpat Nagar):</strong> Offers massive variety in laces, borders, designer fabrics, and boutique accessories.</li>
      <li><strong>Mumbai (Mangaldas Market):</strong> Great for premium silk, linen, and custom prints.</li>
    </ul>
    <p><strong>Evaluating fabric quality:</strong> Always inspect three key metrics before buying: GSM (Grams per Square Meter, representing thickness), thread count, and colorfastness. Request a small swatch to wash and test for color bleeding before purchasing a full fabric roll.</p>`,
    `<h4>2. Negotiating Minimum Order Quantities (MOQs)</h4>
    <p>Wholesale traders prefer selling in bulk rolls (Thans), which usually require a minimum purchase of 100 meters per color. For a micro-boutique, buying massive volumes upfront drains cash reserves. Use these negotiation strategies to lower MOQs:</p>
    <ol>
      <li><strong>Buy "Leftovers":</strong> Ask wholesalers for roll ends or factory leftovers (cut pieces under 10 meters). Traders are often eager to clear these at deep discounts.</li>
      <li><strong>Cooperative Sourcing:</strong> Partner with other local boutique owners to place a joint bulk order, splitting the cost and material rolls.</li>
      <li><strong>Build Long-term Rapport:</strong> Explain your growth plan. Tell the supplier: *"I am launching a boutique. If this initial 10-meter sample sells well, I will buy 100 meters next month."* Wholesalers are often willing to support emerging creators who show business maturity.</li>
    </ol>
    <h4>3. Sourcing Logistics & Supply Chain Security</h4>
    <p>Always factor in transport costs (such as local train cargo or bus deliveries) when calculating material costs. Keep contact details of at least three suppliers to avoid production delays if one merchant runs out of stock.</p>`
  ],
  11: [
    `<h4>1. Sourcing Food-Grade Packaging Materials</h4>
    <p>For home bakeries, tiffin services, and pickle brands, packaging is not just a marketing container—it is a critical barrier that maintains food safety, shelf-life, and hygiene. Using sub-standard materials leads to soggy pastries, oil leakages, and chemical contamination.</p>
    <ul>
      <li><strong>Brown Kraft Paper Boxes:</strong> The eco-friendly gold standard for dry bakery items (cookies, muffins, breads). They are breathable, preventing condensations that make crusts soggy, and are highly biodegradable.</li>
      <li><strong>PET Containers and Glass Jars:</strong> Best for liquid-heavy products (pickles, jams, curry bases). Glass is chemically inert, meaning it will not react with acidic tomato or vinegar layers. PET is lightweight and shatterproof.</li>
      <li><strong>Vacuum Sealing Bags:</strong> Excellent for extending the shelf life of dry spices, dehydrated vegetables, and chips. Vacuum sealing removes oxygen, preventing mold and maintaining freshness for up to 6 months.</li>
    </ul>`,
    `<h4>2. FSSAI Labeling Regulations & Brand Aesthetics</h4>
    <p>Even as a home-based micro-enterprise, complying with food labeling guidelines builds immense trust with customers and keeps you legally compliant. Your labels should clearly state:</p>
    <ol>
      <li><strong>Veg/Non-Veg Logo:</strong> A green filled circle in a green square for vegetarian food, or a brown circle in a brown square for non-vegetarian items.</li>
      <li><strong>Net Weight & Expiry Date:</strong> State the exact quantity (e.g. *"Net Wt: 250g"*) and clear storage instructions (e.g. *"Best before 15 days from packaging. Keep refrigerated."*).</li>
      <li><strong>Ingredient Declaration & Allergen Warnings:</strong> List ingredients in descending order of weight. Always highlight allergens like wheat, nuts, dairy, or soy: *"Contains Wheat & Dairy."*</li>
    </ol>
    <h4>3. Cost-Effective Brand Styling</h4>
    <p>You do not need expensive custom-printed boxes. Buy plain boxes in bulk and customize them using rubber stamps of your logo, colored jute strings, and personalized thank-you tags. This adds an artisanal, premium feel for under ₹5 per package.</p>`
  ],
  13: [
    `<h4>1. Setting Up Your Light Source & Backdrop</h4>
    <p>High-quality product photography is the single biggest factor that converts online browsers into buyers. If your images are dark, blurry, or cluttered, customers will assume your products are of low quality. You do not need an expensive DSLR camera; modern smartphone cameras are fully capable of capturing professional images with the correct setup.</p>
    <ul>
      <li><strong>Natural Daylight (The Window Setup):</strong> Never use your phone's direct flash. Flash creates harsh white highlights and deep black shadows. Instead, place a table near a window. Morning and late afternoon sun provides soft, diffused light that brings out natural colors.</li>
      <li><strong>DIY Reflector Boards:</strong> Position a plain white sheet of cardboard opposite the window. This acts as a reflector, bouncing light back onto the shaded side of your product and removing dark shadows.</li>
      <li><strong>Clean, Clutter-Free Backdrops:</strong> Use white foam boards, light wooden tables, or plain marble tiles. Avoid busy household backgrounds (like bedsheets or cluttered kitchens) to keep the focus entirely on the product.</li>
    </ul>`,
    `<h4>2. Smartphone Camera Settings & Editing Hacks</h4>
    <p>Optimize your phone's camera software before clicking to capture maximum detail:</p>
    <ol>
      <li><strong>Turn on Gridlines:</strong> Go to settings and enable the 3x3 grid. Align your product at the intersections of the lines (the Rule of Thirds) for a balanced, professional composition.</li>
      <li><strong>Lock Exposure and Focus:</strong> Tap and hold the screen on your product. This locks the focus and prevents the camera from auto-adjusting brightness if you move. Slide the exposure bar slightly down to avoid washed-out white spots.</li>
      <li><strong>Clean the Lens:</strong> Always wipe your phone camera lens with a microfiber cloth before shooting. Lint and fingerprint grease cause blurry, hazy images.</li>
    </ol>
    <h4>3. Mobile Editing Best Practices</h4>
    <p>Import your photos into free editing apps like <strong>Snapseed</strong> or <strong>Lightroom Mobile</strong>. Adjust these sliders conservatively: increase *Brightness* slightly, boost *Contrast* to make colors pop, and adjust *Warmth* to match the fabric or ingredient colors exactly. Avoid using heavy, artificial filters that distort the product's true appearance.</p>`
  ],
  15: [
    `<h4>1. Decoupling the MUDRA Scheme Categories</h4>
    <p>Access to credit is the primary bottleneck for micro-enterprises trying to transition from a home kitchen or boutique into a commercial unit. To bridge this gap, the Government of India launched the **Pradhan Mantri MUDRA Yojana (PMMY)**, which offers zero-collateral, low-interest bank loans to micro-business creators through commercial and regional rural banks.</p>
    <p>The MUDRA scheme is divided into three distinct financing tiers based on the growth stage of the business:</p>
    <ul>
      <li><strong>Shishu (Loans up to ₹50,000):</strong> Tailored for raw beginners who need starting capital to purchase their first assets (like a sewing machine, OTG oven, or basic computer). Requires minimal paperwork and has the fastest processing time.</li>
      <li><strong>Kishor (Loans from ₹50,000 to ₹5 Lakhs):</strong> Aimed at active businesses that need funds to expand inventory, purchase larger equipment, or rent a shop.</li>
      <li><strong>Tarun (Loans from ₹5 Lakhs to ₹10 Lakhs):</strong> Best for established micro-enterprises requiring major commercial scaling.</li>
    </ul>`,
    `<h4>2. Document Checklist and Approaching the Bank</h4>
    <p>While MUDRA loans do not require collateral (guarantees like land or gold), banks will evaluate your credit history and business viability. Prepare this document file before meeting the branch manager:</p>
    <ol>
      <li><strong>Udyam Registration Certificate:</strong> The free MSME registration certificate from the central government, proving your business is registered.</li>
      <li><strong>Business Project Report:</strong> A simple 2-page document listing your CapEx purchases, projected monthly OpEx, estimated unit sales, and profit margin analysis.</li>
      <li><strong>KYC Documents:</strong> Aadhaar Card, PAN Card, and Address Proof (such as a light bill or shop license).</li>
    </ol>
    <h4>3. Navigating Bank Discussions</h4>
    <p>Do not ask for a loan to "run my house." Emphasize profit metrics: *"I am requesting ₹40,000 under the Shishu scheme to purchase a high-capacity OTG oven. This will increase my weekly production capacity from 10 cakes to 50 cakes, generating a projected profit of ₹12,000/month, which covers the monthly loan EMI of ₹1,800."* This demonstrates business acumen.</p>`
  ],
  17: [
    `<h4>1. Setting Up Your Cultivation Dark Room</h4>
    <p>Mushroom cultivation (especially Oyster and Button varieties) is one of the highest-yielding micro-agri setups, requiring minimal land. You can grow up to 50kg of mushrooms monthly in a spare 10x10 dark room. However, mushrooms are fungi, not plants. They do not use soil or photosynthesis, and require highly controlled environment conditions to spawn.</p>
    <ul>
      <li><strong>Substrate Preparation (Straw Sterilization):</strong> Paddy or wheat straw acts as the growing medium. Boil the straw for 2 hours or soak it in a chemical disinfectant solution to kill wild molds. Drain completely until the straw is damp but not dripping wet.</li>
      <li><strong>Spawning (Inoculation):</strong> Layer the sterilized straw in clear plastic bags, mixing in mushroom spawn (seed). Punch 10-12 small air holes around the bag to allow gaseous exchange.</li>
      <li><strong>Dark Room Setup:</strong> Hang the bags in a dark, clean room. Maintain temperature between 22°C and 28°C. Keep light minimal, as light halts mycelium growth during the early stages.</li>
    </ul>`,
    `<h4>2. Humidity Control and Harvesting Cycles</h4>
    <p>Once mycelium covers the straw bag (turning it completely white in 15-20 days), slash small slits in the plastic. This triggers mushroom pinheads to emerge. The bags now require light and high moisture levels:</p>
    <ol>
      <li><strong>Maintain High Humidity:</strong> Mushrooms are 90% water. Spray the room walls and hanging bags with clean water 3-4 times daily to maintain a relative humidity level of 80% to 90%. Use a cheap digital hygrometer to track humidity.</li>
      <li><strong>Harvesting indicators:</strong> Harvest mushrooms when the edges of the caps begin to flatten out or roll upwards. Do not pull them out aggressively; twist the cluster gently from the straw bed to avoid damaging neighboring buds.</li>
    </ol>
    <h4>3. Post-Harvest Preservation</h4>
    <p>Mushrooms have a short shelf life of 24-48 hours. Store harvested crops in brown paper bags inside a refrigerator to prevent browning. For long-distance sales, sun-dry or dehydrate mushrooms, packing them in airtight plastic bags to extend shelf life to 6 months.</p>`
  ],
  20: [
    `<h4>1. Defining Scope of Work and Revision Limits</h4>
    <p>For freelance designers, content writers, developers, and photographers, client disputes are a common hazard. Typical issues include "scope creep" (clients asking for extra features without extra pay), infinite revision requests, and outright payment delays. Writing a simple, clear service agreement before starting any work protects your time and income.</p>
    <ul>
      <li><strong>Detail the Scope of Work (SOW):</strong> Avoid vague descriptions like *"Design a website."* Be highly specific: *"Complete design and development of a 5-page static website (Home, About, Services, Gallery, Contact) using HTML/CSS. Excludes logo design and copy writing."*</li>
      <li><strong>Set Strict Revision Limits:</strong> Detail the exact number of modifications included: *"The price includes up to two rounds of minor modifications (text shifts, color tweaks). Additional revisions will be billed at ₹300 per hour."* This prevents clients from requesting weekly overhauls.</li>
      <li><strong>Set Milestone Payments:</strong> Never start work without a deposit. A standard format is: <strong>50% advance</strong> before work begins, 30% upon approval of intermediate design drafts, and 20% final payment before transferring files or launching code.</li>
    </ul>`,
    `<h4>2. Intellectual Property (IP) Rights & Termination</h4>
    <p>A contract should clearly state when ownership of the work transfers from the creator to the client. This ensures the client cannot use your intermediate drafts without paying you.</p>
    <ol>
      <li><strong>IP Transfer Clause:</strong> Specify that copyrights transfer only after final payment: *"All copyright and intellectual property rights in the final designs will be transferred to the client upon receipt of the final 20% payment. Intermediate drafts remain the property of the creator."*</li>
      <li><strong>Termination & Kill Fee:</strong> If a client cancels the project midway, you should be compensated for the work done: *"If the project is cancelled by the client, the 50% advance deposit is non-refundable. The client will be billed for any completed milestones up to the date of cancellation."*</li>
    </ol>
    <h4>3. Simple Contract Draft Template</h4>
    <p>Keep your contract under 1 page. Send it as a PDF and request the client to respond with: *"I agree to these terms."* via email or WhatsApp chat. In India, this digital confirmation acts as a legally valid contract for micro-gigs.</p>`
  ],
  default: [
    `<h4>1. Cost-Plus vs. Value-Based Pricing</h4>
    <p>Setting the right price is critical to the survival of your micro-business. If you price too low, you compress your margins and cannot pay yourself a fair wage. If you price too high, local customers will choose competitor brands. Most entrepreneurs default to cost-plus pricing, but value-based pricing yields higher profit margins.</p>
    <p>Cost-plus pricing involves adding a flat percentage mark-up to your raw material expenses. While easy to calculate, it ignores the quality, uniqueness, and custom details of your work. Value-based pricing builds your price around customer perception and quality benefits.</p>`,
    `<h4>2. Calculating margins and handling negotiations</h4>
    <p>To calculate a healthy price, sum your direct materials, labor, and a 10% overhead buffer. Ensure your final selling price carries at least a 35% margin to buffer against sudden cost spikes.</p>
    <p>When customers ask for discounts, do not slash your rate. Instead, offer bulk bundles or adjust the scope of work to protect your profit margin: <em>"I cannot reduce the price of the premium package, but I can offer our basic set to fit your budget."</em></p>`
  ]
};


const MENTORS_DATABASE = [
  {
    id: 1,
    name: "Meera Deshmukh",
    title: "Food Business Expert & Bakery Owner",
    rating: 4.9,
    reviews: 42,
    expertise: ["food", "marketing"],
    tags: ["Baking", "FSSAI Help", "Retail"],
    bio: "Launched 'Meera's Hearth' in 2021. Specializes in scaling home kitchens into full commercial bakeries."
  },
  {
    id: 2,
    name: "Rajesh Varma",
    title: "Chartered Accountant & Business Mentor",
    rating: 4.8,
    reviews: 31,
    expertise: ["finance", "business"],
    tags: ["GST Registration", "Bookkeeping", "Loans"],
    bio: "Helped over 150 micro-businesses register, maintain daily accounts, and access MUDRA bank loans."
  },
  {
    id: 3,
    name: "Aditi Sen",
    title: "Digital Freelancer & Marketing Mentor",
    rating: 5.0,
    reviews: 58,
    expertise: ["marketing", "digital"],
    tags: ["Social Media", "Upwork", "Portfolio Setup"],
    bio: "Expert designer who supports graduates and freelance designers to get local business client retainers."
  },
  {
    id: 4,
    name: "Harish Patel",
    title: "Organic Farmer & Cooperative Leader",
    rating: 4.7,
    reviews: 26,
    expertise: ["business", "agri"],
    tags: ["Organic Crops", "Mushroom Growth", "Markets"],
    bio: "Manages a cooperative of 40 rural farmers. Expert in soil preparation, organic supply chains, and market rates."
  },
  {
    id: 5,
    name: "Rekha Nair",
    title: "Boutique Owner & Fashion Mentor",
    rating: 4.9,
    reviews: 47,
    expertise: ["marketing", "crafts"],
    tags: ["Tailoring", "Boutique Design", "Fabric Sourcing"],
    bio: "Owns 'Rekha's Threads' brand. Mentors women setting up home boutiques, custom embroidery, and stitching units."
  },
  {
    id: 6,
    name: "Sameer Sheikh",
    title: "Hardware Technician & Shop Owner",
    rating: 4.8,
    reviews: 39,
    expertise: ["business", "repair"],
    tags: ["Mobile Repair", "Appliance Fix", "Tool Kits"],
    bio: "Runs a chain of local repair kiosks. Mentors youth to learn electrical diagnostics and startup trade toolkits."
  },
  {
    id: 7,
    name: "Dr. Anil Joshi",
    title: "Micro-Finance & MSME Scheme Advisor",
    rating: 4.9,
    reviews: 64,
    expertise: ["finance", "business"],
    tags: ["Udyam Setup", "Govt Subsidies", "Loans"],
    bio: "Retired banker with 20+ years of micro-credit expertise. Helps navigate central and state-level subsidy schemes."
  },
  {
    id: 8,
    name: "Kavita Sharma",
    title: "Senior Stylist & Salon Entrepreneur",
    rating: 4.8,
    reviews: 33,
    expertise: ["marketing", "crafts"],
    tags: ["Home Salon", "Bridal Makeup", "Hygiene Standard"],
    bio: "Founder of 'Glitz Beauty'. Supports makeup artists and hair stylists to launch premium home-based salon practices."
  },
  {
    id: 9,
    name: "Vikram Singh",
    title: "Commercial Photographer & Videographer",
    rating: 4.9,
    reviews: 50,
    expertise: ["marketing", "repair"],
    tags: ["Event Shoot", "Catalog Photo", "Editing Tools"],
    bio: "Shoots portfolio collections for e-commerce and local events. Guides beginners on lens choice and low-cost lights."
  },
  {
    id: 10,
    name: "Prof. Shanti Rao",
    title: "Coaching Center Director & Tutor",
    rating: 4.7,
    reviews: 29,
    expertise: ["business", "repair"],
    tags: ["Tutoring Class", "Lesson Plan", "EdTech Apps"],
    bio: "Manages 'Rao Academy'. Helps teachers and college graduates organize homework centers and structured coaching classes."
  }
];

const FORUM_THREADS = [
  {
    id: 1,
    title: "Which municipal license is needed for a tailoring boutique in Maharashtra?",
    body: "Hi everyone, I am setting up a boutique in Nagpur. Do I need a Shop & Establishment Act license (Gumasta) if I work solely from my apartment with no helper? Please advise.",
    author: "Priya Sharma",
    category: "legal",
    votes: 18,
    replies: 4,
    verifiedAnswer: "Yes, even from home, if you advertise or trade, getting a basic Gumasta license is highly recommended. It acts as official address proof for opening a bank account. In Maharashtra, it is free/online for under 10 employees."
  },
  {
    id: 2,
    title: "My first ₹5,000 order completed! Tips for custom packaging",
    body: "I completed a custom organic muffin order for a school birthday party! To make a great impression, I purchased brown recycled paper bags and custom rubber-stamped my logo. Parents loved it!",
    author: "Rakesh Kumar",
    category: "marketing",
    votes: 32,
    replies: 7,
    verifiedAnswer: ""
  }
];

const JOBS_DATABASE = [
  {
    id: 1,
    title: "Bakery Chef Trainer",
    company: "Livelihood Training Center",
    type: "Part-time Contract",
    location: "Semi-Urban Center",
    salary: "₹15,000 / month",
    skills: ["Baking", "Tutoring & Teaching"]
  },
  {
    id: 2,
    title: "Freelance Logo & Pamphlet Designer",
    company: "Sagar Sweet Mart",
    type: "One-time Gig",
    location: "Remote / Nagpur",
    salary: "₹3,500 fixed",
    skills: ["Graphic Design"]
  },
  {
    id: 3,
    title: "Custom Embroidery & Sewing Helper",
    company: "Elegance Boutique",
    type: "Full-time Job",
    location: "City Commercial Market",
    salary: "₹18,000 / month",
    skills: ["Tailoring", "Sewing & Embroidery"]
  }
];

// Global Auth State
let authMode = "login";

// --- APP INITIALIZATION ---
window.onload = function() {
  // Initialize Users DB if not present
  let usersDB = localStorage.getItem("entreskill_users");
  if (!usersDB) {
    const defaultUsers = [
      {
        name: "Rakesh Kumar",
        email: "aspiring@entreskill.com",
        password: "password123",
        role: "user",
        xp: 350,
        streak: 5,
        skills: ["Baking", "Cooking", "Food Preparation"],
        interests: ["Food Service", "Product Sales"],
        badges: ["First Milestone", "Idea Explorer", "Resource Reader"],
        bookmarkedIdeas: [2],
        activeRoadmap: {
          title: "Organic Bakery Startup",
          ideaId: 2,
          progress: 40,
          phases: [
            {
              id: "phase1",
              title: "Phase 1 — Validate Your Idea (Week 1–2)",
              milestone: "Completed Idea Validation Worksheet",
              duration: "Week 1-2",
              status: "completed",
              tasks: [
                { text: "Define your unique value proposition (UVP)", checked: true },
                { text: "Research local bakery demand & competitor pricing", checked: true },
                { text: "Conduct 5 informal customer interviews with neighbors", checked: true }
              ]
            },
            {
              id: "phase2",
              title: "Phase 2 — Build Your Foundation (Week 3–6)",
              milestone: "Business Setup Checklist Completed",
              duration: "Week 3-6",
              status: "active",
              tasks: [
                { text: "List required kitchen tools, equipment & ingredient cost estimates", checked: true },
                { text: "Identify skill gaps and read 'Baking Standards' guide", checked: false },
                { text: "Choose business structure (sole proprietorship vs partnership)", checked: false }
              ]
            },
            {
              id: "phase3",
              title: "Phase 3 — Get Legal & Official (Week 7–10)",
              milestone: "Business Legally Registered",
              duration: "Week 7-10",
              status: "pending",
              tasks: [
                { text: "Register business name with local municipal authority", checked: false },
                { text: "Obtain Food Safety license (FSSAI license)", checked: false },
                { text: "Open a dedicated business bank account", checked: false }
              ]
            },
            {
              id: "phase4",
              title: "Phase 4 — Launch & Acquire Customers (Week 11–16)",
              milestone: "First Revenue Achieved",
              duration: "Week 11-16",
              status: "pending",
              tasks: [
                { text: "Create Google My Business profile & WhatsApp business catalog", checked: false },
                { text: "Deploy WhatsApp/local referral marketing deals", checked: false },
                { text: "Close first 3 catering orders", checked: false }
              ]
            },
            {
              id: "phase5",
              title: "Phase 5 — Optimize & Scale (Month 5+)",
              milestone: "Sustainable Monthly Revenue Reached",
              duration: "Month 5+",
              status: "pending",
              tasks: [
                { text: "Track monthly expenses, ingredient costs & net profits", checked: false },
                { text: "Gather and act on initial customer feedback surveys", checked: false },
                { text: "Explore hired helpers or local distribution partners", checked: false }
              ]
            }
          ]
        }
      },
      {
        name: "Mentor Meera",
        email: "meera.d@entreskill.com",
        password: "password123",
        role: "mentor",
        xp: 890,
        streak: 3,
        skills: ["Food Setup", "Marketing", "Retail Scaling"],
        interests: ["Food Service"],
        badges: ["Verified Mentor"],
        bookmarkedIdeas: [],
        activeRoadmap: null
      },
      {
        name: "Platform Administrator",
        email: "admin@entreskill.com",
        password: "password123",
        role: "admin",
        xp: 1200,
        streak: 10,
        skills: [],
        interests: [],
        badges: ["Admin Access"],
        bookmarkedIdeas: [],
        activeRoadmap: null
      }
    ];
    localStorage.setItem("entreskill_users", JSON.stringify(defaultUsers));
  }

  // Load state from localStorage if available
  const savedState = localStorage.getItem("entreskill_state");
  if (savedState) {
    try {
      state = JSON.parse(savedState);
    } catch (e) {
      console.error("Failed to load local state, using defaults", e);
    }
  }

  // Set active page view based on login state
  if (localStorage.getItem("entreskill_logged_in") === "true") {
    document.getElementById("login-page").style.display = "none";
    document.getElementById("main-app").style.display = "flex";
    updateProfileDisplay();
    switchView(state.activeView);
  } else {
    document.getElementById("login-page").style.display = "flex";
    document.getElementById("main-app").style.display = "none";
  }

  // Populate dynamic UI elements initially
  renderSkillsCloud();
  renderInterestsGrid();
  renderBusinessIdeas();
  renderLearningResources();
  renderMentorsList();
  renderForumThreads();
  renderForumLeaderboard();
  renderFAQs();
  renderJobsList();
  renderCalendar();
  renderAdminQueues();
  updateDashboardViews();
};

function saveState() {
  localStorage.setItem("entreskill_state", JSON.stringify(state));
  
  // Sync changes back to persistent users database in localStorage
  let users = JSON.parse(localStorage.getItem("entreskill_users") || "[]");
  const userIdx = users.findIndex(u => u.email === state.currentUser.email);
  if (userIdx !== -1) {
    users[userIdx] = {
      ...users[userIdx],
      name: state.currentUser.name,
      role: state.currentUser.role,
      skills: state.currentUser.skills,
      interests: state.currentUser.interests,
      xp: state.currentUser.xp,
      streak: state.currentUser.streak,
      badges: state.currentUser.badges,
      bookmarkedIdeas: state.currentUser.bookmarkedIdeas,
      activeRoadmap: state.activeRoadmap
    };
    localStorage.setItem("entreskill_users", JSON.stringify(users));
  }
}

// --- LOGIN & LOGOUT ---
function setLoginRole(role) {
  state.selectedLoginRole = role;
  
  // Update UI active buttons
  document.getElementById("role-user-btn").classList.remove("active");
  document.getElementById("role-mentor-btn").classList.remove("active");
  document.getElementById("role-admin-btn").classList.remove("active");
  
  document.getElementById(`role-${role}-btn`).classList.add("active");
}

function toggleAuthForm(event) {
  if (event) event.preventDefault();
  
  const nameGroup = document.getElementById("signup-name-group");
  const subtitle = document.getElementById("auth-subtitle");
  const submitBtn = document.getElementById("submit-auth-btn");
  const toggleFooter = document.getElementById("auth-toggle-footer");
  
  if (authMode === "login") {
    authMode = "signup";
    nameGroup.style.display = "block";
    subtitle.innerText = "Create your free account. Fill details below.";
    submitBtn.innerText = "Register Account";
    toggleFooter.innerHTML = 'Already have an account? <a href="#" onclick="toggleAuthForm(event)">Sign In</a>';
    
    // Clear default inputs for sign up
    document.getElementById("login-email").value = "";
    document.getElementById("login-password").value = "";
    document.getElementById("login-name").value = "";
  } else {
    authMode = "login";
    nameGroup.style.display = "none";
    subtitle.innerText = "Turn Your Skills Into a Startup. Starting Today.";
    submitBtn.innerText = "Start Your Journey";
    toggleFooter.innerHTML = 'New here? <a href="#" onclick="toggleAuthForm(event)">Create Account</a>';
    
    // Pre-fill default credentials for ease of test
    document.getElementById("login-email").value = "aspiring@entreskill.com";
    document.getElementById("login-password").value = "password123";
  }
}

function handleLogin(event) {
  if (event) event.preventDefault();
  
  const loginEmail = document.getElementById("login-email").value.trim().toLowerCase();
  const loginPassword = document.getElementById("login-password").value;
  
  // Load users database
  let users = JSON.parse(localStorage.getItem("entreskill_users") || "[]");
  
  if (authMode === "signup") {
    const loginName = document.getElementById("login-name").value.trim();
    if (!loginName || !loginEmail || !loginPassword) {
      alert("Please fill in all registration fields!");
      return;
    }
    
    // Check if email already registered
    const existingUser = users.find(u => u.email === loginEmail);
    if (existingUser) {
      alert("This email is already registered! Please switch to Sign In.");
      return;
    }
    
    // Register new user
    const newUser = {
      name: loginName,
      email: loginEmail,
      password: loginPassword,
      role: state.selectedLoginRole,
      xp: state.selectedLoginRole === "user" ? 100 : state.selectedLoginRole === "mentor" ? 200 : 500,
      streak: 1,
      skills: state.selectedLoginRole === "mentor" ? ["Mentoring", "Business Setup"] : [],
      interests: [],
      badges: state.selectedLoginRole === "user" ? ["First Registration"] : state.selectedLoginRole === "mentor" ? ["Verified Mentor"] : ["Admin Access"],
      bookmarkedIdeas: [],
      activeRoadmap: null
    };
    
    users.push(newUser);
    localStorage.setItem("entreskill_users", JSON.stringify(users));
    
    // Set active state
    state.currentUser = newUser;
    state.activeRoadmap = null;
    
    alert(`Account created successfully as ${newUser.role.toUpperCase()}!`);
  } else {
    // Check matching user in DB
    let user = users.find(u => u.email === loginEmail);
    
    // If not found, create user on the fly if not in DB to prevent locking out old logins
    if (!user) {
      const parsedName = loginEmail.split('@')[0].split(/[\._-]/).map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
      user = {
        name: parsedName,
        email: loginEmail,
        password: loginPassword || "password123",
        role: state.selectedLoginRole,
        xp: state.selectedLoginRole === "user" ? 100 : state.selectedLoginRole === "mentor" ? 200 : 500,
        streak: 1,
        skills: state.selectedLoginRole === "mentor" ? ["Mentoring", "Business Setup"] : [],
        interests: [],
        badges: ["First Login"],
        bookmarkedIdeas: [],
        activeRoadmap: null
      };
      users.push(user);
      localStorage.setItem("entreskill_users", JSON.stringify(users));
    } else {
      // Validate password
      if (loginPassword && user.password !== loginPassword) {
        alert("Incorrect password! Please try again.");
        return;
      }
    }
    
    // Load from DB
    state.currentUser = {
      name: user.name,
      email: user.email,
      role: user.role,
      skills: user.skills || [],
      interests: user.interests || [],
      xp: user.xp || 0,
      streak: user.streak || 1,
      badges: user.badges || [],
      bookmarkedIdeas: user.bookmarkedIdeas || []
    };
    state.activeRoadmap = user.activeRoadmap || null;
  }
  
  localStorage.setItem("entreskill_logged_in", "true");
  saveState();
  
  // Transition UI
  document.getElementById("login-page").style.display = "none";
  document.getElementById("main-app").style.display = "flex";
  
  updateProfileDisplay();
  switchView("dashboard");
  updateDashboardViews();
}

function mockGoogleLogin() {
  document.getElementById("login-email").value = "google.user@entreskill.com";
  document.getElementById("login-password").value = "googlepass";
  if (authMode === "signup") {
    document.getElementById("login-name").value = "Google User";
  }
  setLoginRole("user");
  handleLogin();
}

function handleLogout() {
  localStorage.removeItem("entreskill_logged_in");
  localStorage.removeItem("entreskill_state");
  location.reload();
}

// --- PROFILE & LAYOUT RENDERERS ---
function updateProfileDisplay() {
  // Top bar profile display
  document.getElementById("user-avatar").innerText = state.currentUser.name.charAt(0);
  document.getElementById("user-display-name").innerText = state.currentUser.name;
  document.getElementById("user-display-role").innerText = state.currentUser.role + " account";
  document.getElementById("user-xp-display").innerText = state.currentUser.xp;
  document.getElementById("user-streak-display").innerText = state.currentUser.streak;

  // Profile page display
  const avatarCard = document.getElementById("profile-card-avatar");
  if (avatarCard) avatarCard.innerText = state.currentUser.name.charAt(0);
  
  const nameCard = document.getElementById("profile-card-name");
  if (nameCard) nameCard.innerText = state.currentUser.name;
  
  const roleCard = document.getElementById("profile-card-role");
  if (roleCard) roleCard.innerText = state.currentUser.role.toUpperCase() + " PROFILE";
  
  const xpCard = document.getElementById("profile-card-xp");
  if (xpCard) xpCard.innerText = state.currentUser.xp;
  
  const streakCard = document.getElementById("profile-card-streak");
  if (streakCard) streakCard.innerText = state.currentUser.streak;
  
  const badgeCountCard = document.getElementById("profile-card-badges-count");
  if (badgeCountCard) badgeCountCard.innerText = state.currentUser.badges.length;

  // Render list of skills and badges on Profile page
  const skillsContainer = document.getElementById("profile-card-skills");
  if (skillsContainer) {
    skillsContainer.innerHTML = state.currentUser.skills.map(s => `<span class="tag-item selected" style="cursor:default;">${s}</span>`).join('');
  }

  const badgesContainer = document.getElementById("profile-card-badges-grid");
  if (badgesContainer) {
    badgesContainer.innerHTML = state.currentUser.badges.map(b => `
      <div class="badge badge-green" style="padding: 10px 16px; font-size:13px; display:inline-flex; align-items:center; gap:6px;">
        ⭐ ${b}
      </div>
    `).join('');
  }

  // Adjust sidebar link visibility per role
  const sidebarItems = document.querySelectorAll(".sidebar-item");
  sidebarItems.forEach(item => {
    const rolesAllowed = item.getAttribute("data-role");
    if (rolesAllowed) {
      const rolesArray = rolesAllowed.split(" ");
      if (rolesArray.includes(state.currentUser.role)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    } else {
      // Available to all
      item.style.display = "block";
    }
  });

  // Toggle Welcome CTA
  const heroCta = document.getElementById("hero-wizard-cta");
  if (heroCta) {
    if (state.currentUser.role === "user") {
      heroCta.style.display = "inline-flex";
    } else {
      heroCta.style.display = "none";
    }
  }
}

function updateDashboardViews() {
  // Render welcome title
  document.getElementById("welcome-message").innerText = `Welcome back, ${state.currentUser.name}!`;

  // Dynamic lists in Dashboard
  const userElements = document.querySelector(".user-dashboard-elements");
  const mentorElements = document.querySelector(".mentor-dashboard-elements");
  const adminElements = document.querySelector(".admin-dashboard-elements");

  if (state.currentUser.role === "user") {
    userElements.style.display = "block";
    mentorElements.style.display = "none";
    adminElements.style.display = "none";
    
    if (state.activeRoadmap) {
      document.getElementById("active-roadmap-title").innerText = state.activeRoadmap.title;
      const completedPhases = state.activeRoadmap.phases.filter(p => p.status === "completed").length;
      document.getElementById("active-roadmap-phase-count").innerText = `${completedPhases} / 5 Phases Completed`;
      
      const pct = Math.round((completedPhases / 5) * 100);
      document.getElementById("dashboard-progress-percent").innerText = `${pct}%`;
      // Calculate circle offset (226.19 max dashoffset)
      const offset = 226.19 - (226.19 * pct) / 100;
      document.getElementById("dashboard-progress-ring").setAttribute("stroke-dashoffset", offset);
    } else {
      document.getElementById("active-roadmap-title").innerText = "No Active Roadmap";
      document.getElementById("active-roadmap-phase-count").innerText = "Generate your first plan to start tracking";
      document.getElementById("dashboard-progress-percent").innerText = "0%";
      document.getElementById("dashboard-progress-ring").setAttribute("stroke-dashoffset", 226.19);
    }
    
    // Render bookmarked cards on dashboard
    renderSavedIdeasDashboard();
  } else if (state.currentUser.role === "mentor") {
    userElements.style.display = "none";
    mentorElements.style.display = "block";
    adminElements.style.display = "none";
  } else {
    userElements.style.display = "none";
    mentorElements.style.display = "none";
    adminElements.style.display = "block";
  }

  // Display badges in dashboard right sidebar
  const dashboardBadges = document.getElementById("dashboard-badges-list");
  if (dashboardBadges) {
    dashboardBadges.innerHTML = state.currentUser.badges.map(b => `
      <span class="badge badge-green" title="Earned Badge" style="padding:8px 12px; font-size:12px;">🌟 ${b}</span>
    `).join('');
  }
}

// Toggle Sidebar Collapse
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const btn = document.getElementById("toggle-sidebar");
  state.sidebarCollapsed = !state.sidebarCollapsed;
  
  if (state.sidebarCollapsed) {
    sidebar.classList.add("collapsed");
    btn.innerText = "▶";
  } else {
    sidebar.classList.remove("collapsed");
    btn.innerText = "◀";
  }
}

// Toggle Topbar Dropdown Menu
function toggleProfileDropdown(event) {
  event.stopPropagation();
  const dropdown = document.getElementById("profile-dropdown-menu");
  dropdown.classList.toggle("show");
}

document.addEventListener("click", function() {
  const dropdown = document.getElementById("profile-dropdown-menu");
  if (dropdown) dropdown.classList.remove("show");
});

// --- CLIENT-SIDE ROUTER ---
function switchView(viewId) {
  state.activeView = viewId;
  saveState();

  // Hide all pages, show selected
  const views = document.querySelectorAll(".page-view");
  views.forEach(v => v.classList.remove("active"));
  
  const targetView = document.getElementById(`view-${viewId}`);
  if (targetView) targetView.classList.add("active");

  // Update active sidebar link
  const sidebarItems = document.querySelectorAll(".sidebar-item");
  sidebarItems.forEach(item => item.classList.remove("active"));
  
  const activeNav = document.getElementById(`nav-${viewId}`);
  if (activeNav) activeNav.classList.add("active");

  // Update Topbar Breadcrumb Title
  const formattedTitle = viewId.replace("-", " ").toUpperCase();
  document.getElementById("page-title").innerText = formattedTitle;

  // Refresh lists that might depend on state updates
  if (viewId === "dashboard") {
    updateDashboardViews();
  } else if (viewId === "roadmap") {
    renderRoadmapConfigPanel();
  } else if (viewId === "settings") {
    loadSettingsInputs();
  }
}

function loadSettingsInputs() {
  document.getElementById("settings-name").value = state.currentUser.name;
  document.getElementById("settings-email").value = state.currentUser.email;
  document.getElementById("settings-password").value = "";
  document.getElementById("settings-streak").value = state.currentUser.streak;
}

function handleSaveSettings(event) {
  event.preventDefault();
  const name = document.getElementById("settings-name").value.trim();
  const email = document.getElementById("settings-email").value.trim();
  const password = document.getElementById("settings-password").value;
  const streak = parseInt(document.getElementById("settings-streak").value);

  if (!name || !email) {
    alert("Name and Email are required!");
    return;
  }

  // Update profile variables
  state.currentUser.name = name;
  state.currentUser.email = email;
  state.currentUser.streak = streak;

  // Simulate password update if provided
  if (password) {
    alert("Password updated successfully!");
  }

  // Save and refresh
  saveState();
  updateProfileDisplay();
  updateDashboardViews();
  
  // Transition back to dashboard
  switchView("dashboard");
  
  alert("Settings saved successfully!");
}

// --- WIZARD FLOW (SKILL PROFILING) ---
function startSkillProfiling() {
  switchView("profiling");
  state.currentWizardStep = 1;
  state.wizardData = { skills: [], interests: [], location: "", budget: "medium", time: "full" };
  renderWizardStep();
}

function renderSkillsCloud() {
  const cloud = document.getElementById("wizard-skills-cloud");
  if (!cloud) return;
  
  cloud.innerHTML = SKILLS_DATABASE.map(skill => `
    <button class="tag-item" onclick="toggleWizardSkill('${skill}', this)">${skill}</button>
  `).join('');
}

function toggleWizardSkill(skill, button) {
  const index = state.wizardData.skills.indexOf(skill);
  if (index === -1) {
    state.wizardData.skills.push(skill);
    button.classList.add("selected");
  } else {
    state.wizardData.skills.splice(index, 1);
    button.classList.remove("selected");
  }
}

function renderInterestsGrid() {
  const grid = document.getElementById("wizard-interests-grid");
  if (!grid) return;
  
  grid.innerHTML = INTERESTS_DATABASE.map(item => `
    <div class="wizard-option-card" onclick="toggleWizardInterest('${item.id}', this)">
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
    </div>
  `).join('');
}

function toggleWizardInterest(interestId, card) {
  const index = state.wizardData.interests.indexOf(interestId);
  if (index === -1) {
    state.wizardData.interests.push(interestId);
    card.classList.add("selected");
  } else {
    state.wizardData.interests.splice(index, 1);
    card.classList.remove("selected");
  }
}

function selectWizardLocation(locationType, card) {
  // Reset selected location cards
  const cards = document.querySelectorAll("#wizard-location-grid .wizard-option-card");
  cards.forEach(c => c.classList.remove("selected"));
  
  state.wizardData.location = locationType;
  card.classList.add("selected");
}

function renderWizardStep() {
  // Hide all wizard contents, show active step content
  for (let i = 1; i <= 5; i++) {
    document.getElementById(`wizard-step-${i}`).classList.remove("active");
    document.querySelector(`.wizard-step-dot[data-step="${i}"]`).classList.remove("active");
  }
  
  document.getElementById(`wizard-step-${state.currentWizardStep}`).classList.add("active");
  document.querySelector(`.wizard-step-dot[data-step="${state.currentWizardStep}"]`).classList.add("active");

  // Mark previous steps as completed
  for (let i = 1; i < state.currentWizardStep; i++) {
    document.querySelector(`.wizard-step-dot[data-step="${i}"]`).classList.add("completed");
  }
  for (let i = state.currentWizardStep; i <= 5; i++) {
    document.querySelector(`.wizard-step-dot[data-step="${i}"]`).classList.remove("completed");
  }

  // Update progress fill percentage (0%, 25%, 50%, 75%, 100%)
  const fillPercentage = ((state.currentWizardStep - 1) / 4) * 100;
  document.getElementById("wizard-progress-fill").style.width = `${fillPercentage}%`;

  // Toggle footer buttons
  const backBtn = document.getElementById("wizard-back-btn");
  const nextBtn = document.getElementById("wizard-next-btn");

  backBtn.style.visibility = (state.currentWizardStep === 1) ? "hidden" : "visible";
  nextBtn.innerText = (state.currentWizardStep === 5) ? "View Matches" : "Next";
}

function wizardNext() {
  if (state.currentWizardStep === 1 && state.wizardData.skills.length === 0) {
    alert("Please select at least one skill to proceed!");
    return;
  }
  if (state.currentWizardStep === 2 && state.wizardData.interests.length === 0) {
    alert("Please select at least one business interest category!");
    return;
  }
  if (state.currentWizardStep === 3 && !state.wizardData.location) {
    alert("Please select a business location category!");
    return;
  }

  if (state.currentWizardStep < 5) {
    state.currentWizardStep++;
    if (state.currentWizardStep === 5) {
      // Build step 5 summary content dynamically
      document.getElementById("wizard-summary-skills-text").innerText = 
        `Skills Matched: ${state.wizardData.skills.join(', ')} \n Interests: ${state.wizardData.interests.join(', ')}`;
    }
    renderWizardStep();
  } else {
    // Finish wizard onboarding! Save variables to user profile
    state.currentUser.skills = [...new Set([...state.currentUser.skills, ...state.wizardData.skills])];
    state.currentUser.interests = [...new Set([...state.currentUser.interests, ...state.wizardData.interests])];
    
    // Reward XP for completing onboarding wizard
    if (!state.currentUser.badges.includes("Profile Completed")) {
      state.currentUser.badges.push("Profile Completed");
      state.currentUser.xp += 100;
    }
    
    saveState();
    updateProfileDisplay();
    
    // Redirect to Business Ideas page to show matching recommendations
    switchView("ideas");
    filterIdeas();
  }
}

function wizardBack() {
  if (state.currentWizardStep > 1) {
    state.currentWizardStep--;
    renderWizardStep();
  }
}

// --- FEATURE: BUSINESS IDEAS ---
function renderBusinessIdeas() {
  const container = document.getElementById("business-ideas-list");
  if (!container) return;

  container.innerHTML = BUSINESS_IDEAS_DATABASE.map(idea => {
    const isBookmarked = state.currentUser.bookmarkedIdeas.includes(idea.id);
    const badgeColor = idea.difficulty === "easy" ? "badge-green" : idea.difficulty === "medium" ? "badge-indigo" : "badge-red";
    const matchColor = idea.match >= 80 ? "color: var(--accent-green-dark); font-weight:700;" : "color: var(--primary-indigo);";

    return `
      <div class="card idea-card card-hover" data-id="${idea.id}" data-difficulty="${idea.difficulty}" data-cost="${idea.cost}">
        <div class="idea-header">
          <div>
            <h3 class="idea-title">${idea.title}</h3>
            <span class="badge ${badgeColor}" style="margin-top: 6px;">${idea.difficulty.toUpperCase()}</span>
          </div>
          <button class="bookmark-btn" onclick="toggleBookmark(${idea.id}, this)" style="font-size:20px; color:${isBookmarked ? 'var(--primary-indigo)' : 'var(--text-light)'}">
            ${isBookmarked ? '★' : '☆'}
          </button>
        </div>
        <p class="idea-body">${idea.desc}</p>
        <div class="idea-meta">
          <div class="meta-row">
            <span class="meta-label">Required Skills:</span>
            <span class="meta-value" style="font-size: 12px; color: var(--primary-indigo);">${idea.skills.join(', ')}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Est. Capital Cost:</span>
            <span class="meta-value">${idea.costStr}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Skill Match:</span>
            <span class="meta-value" style="${matchColor}">${idea.match}% Match</span>
          </div>
        </div>
        <div class="idea-footer">
          <button class="btn btn-primary" style="flex:1; padding:8px 12px; font-size:13px;" onclick="loadIdeaIntoRoadmap(${idea.id})">Get Plan</button>
          <button class="btn btn-secondary" style="padding:8px 12px; font-size:13px;" onclick="alert('Resources loaded dynamically in Learning Library filtered by: ${idea.category}')">Learn</button>
        </div>
      </div>
    `;
  }).join('');
}

function toggleBookmark(ideaId, button) {
  const index = state.currentUser.bookmarkedIdeas.indexOf(ideaId);
  if (index === -1) {
    state.currentUser.bookmarkedIdeas.push(ideaId);
    button.innerHTML = "★";
    button.style.color = "var(--primary-indigo)";
    
    // Add XP reward for research
    state.currentUser.xp += 10;
  } else {
    state.currentUser.bookmarkedIdeas.splice(index, 1);
    button.innerHTML = "☆";
    button.style.color = "var(--text-light)";
  }
  
  saveState();
  updateProfileDisplay();
  updateDashboardViews();
}

function filterIdeas() {
  const difficulty = document.getElementById("ideas-difficulty-filter").value;
  const cost = document.getElementById("ideas-cost-filter").value;
  const cards = document.querySelectorAll("#business-ideas-list .idea-card");

  cards.forEach(card => {
    const cardDiff = card.getAttribute("data-difficulty");
    const cardCost = card.getAttribute("data-cost");

    const diffMatch = (difficulty === "all" || cardDiff === difficulty);
    const costMatch = (cost === "all" || cardCost === cost);

    if (diffMatch && costMatch) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

function renderSavedIdeasDashboard() {
  const container = document.getElementById("dashboard-saved-ideas-list");
  if (!container) return;

  const savedIdeas = BUSINESS_IDEAS_DATABASE.filter(idea => state.currentUser.bookmarkedIdeas.includes(idea.id));
  
  if (savedIdeas.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; padding: 20px; text-align: center; color: var(--text-muted); font-size: 14px;">
        No saved ideas yet. Click 'Explore More' to find business matches!
      </div>
    `;
    return;
  }

  container.innerHTML = savedIdeas.map(idea => `
    <div class="card" style="padding: 16px; border-left: 3px solid var(--primary-indigo);">
      <h4 style="font-size: 14px; font-weight: 700; color: var(--text-primary);">${idea.title}</h4>
      <p style="font-size: 12px; color: var(--text-muted); margin: 6px 0 10px; line-height: 1.4;">${idea.desc.slice(0, 75)}...</p>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="badge badge-green">${idea.match}% Match</span>
        <button class="btn btn-primary" style="padding: 4px 10px; font-size:11px;" onclick="loadIdeaIntoRoadmap(${idea.id})">Build Plan</button>
      </div>
    </div>
  `).join('');
}

// --- FEATURE: AI ROADMAP GENERATOR ---
function renderRoadmapConfigPanel() {
  const select = document.getElementById("roadmap-select-idea");
  if (!select) return;

  // Populate options with user bookmarked ideas or default list
  const options = BUSINESS_IDEAS_DATABASE.map(idea => `
    <option value="${idea.id}" ${state.activeRoadmap && state.activeRoadmap.ideaId === idea.id ? 'selected' : ''}>${idea.title}</option>
  `).join('');
  select.innerHTML = options;

  // Initialize display details based on active selection
  if (select.value) {
    loadPrefilledInputs(select.value);
  }
}

function loadPrefilledInputs(ideaId) {
  const idea = BUSINESS_IDEAS_DATABASE.find(i => i.id == ideaId);
  if (!idea) return;

  // Update budget display pre-fills
  document.getElementById("roadmap-budget").value = idea.costStr;
  
  // Set skill badges
  const skillsContainer = document.getElementById("roadmap-active-skills");
  skillsContainer.innerHTML = idea.skills.map(s => `<span class="badge badge-indigo">${s}</span>`).join('');
}

function loadIdeaIntoRoadmap(ideaId) {
  switchView("roadmap");
  // Set dropdown to match selection
  document.getElementById("roadmap-select-idea").value = ideaId;
  loadPrefilledInputs(ideaId);
}

function generateRoadmap() {
  const ideaId = document.getElementById("roadmap-select-idea").value;
  const idea = BUSINESS_IDEAS_DATABASE.find(i => i.id == ideaId);
  if (!idea) return;

  // Hide empty state, display content wrappers
  document.getElementById("roadmap-empty").style.display = "none";
  document.getElementById("roadmap-content").style.display = "block";
  document.getElementById("roadmap-display-title").innerText = `${idea.title} — Business Roadmap`;

  // Start loader and clear container
  const loader = document.getElementById("roadmap-loader");
  const container = document.getElementById("roadmap-phases-container");
  
  loader.style.display = "flex";
  container.innerHTML = "";

  // Set phase generation sequences
  const mockPhasesData = [
    {
      title: "Phase 1 — Validate Your Idea (Week 1–2)",
      milestone: "Completed Idea Validation Worksheet",
      duration: "Week 1-2",
      loaderText: "AI is analyzing local market competition...",
      tasks: [
        "Define your unique value proposition (UVP)",
        `Research local demand for ${idea.title}`,
        "Conduct 5 informal customer interviews with target group"
      ]
    },
    {
      title: "Phase 2 — Build Your Foundation (Week 3–6)",
      milestone: "Business Setup Checklist Completed",
      duration: "Week 3-6",
      loaderText: "AI is drafting asset checklist and materials...",
      tasks: [
        `List equipment requirements (Est: ${idea.costStr})`,
        "Create brand logo and initial business pricing menu",
        "Formulate ingredient sourcing list/vendors"
      ]
    },
    {
      title: "Phase 3 — Get Legal & Official (Week 7–10)",
      milestone: "Business Legally Registered",
      duration: "Week 7-10",
      loaderText: "AI is reading state licensing guidelines...",
      tasks: [
        "Register sole proprietorship structure",
        idea.category === "food" ? "Apply for FSSAI basic food license registration" : "Register for local commercial permit / Shop Act license",
        "Setup separate digital mobile wallet for business payments"
      ]
    },
    {
      title: "Phase 4 — Launch & Acquire Customers (Week 11–16)",
      milestone: "First Revenue Achieved",
      duration: "Week 11-16",
      loaderText: "AI is writing digital marketing campaign structures...",
      tasks: [
        "Setup Google Business listing & WhatsApp Business product catalog",
        "Publish initial launch discounts to personal networking lists",
        "Complete first 3 customer sales orders successfully"
      ]
    },
    {
      title: "Phase 5 — Optimize & Scale (Month 5+)",
      milestone: "Sustainable Monthly Revenue Reached",
      duration: "Month 5+",
      loaderText: "AI is computing monthly bookkeeping formulas...",
      tasks: [
        "Track monthly net profit margins and raw ingredient expenses",
        "Request customer review ratings on Google Business",
        "Launch second service offering or expand delivery radius"
      ]
    }
  ];

  // Set active roadmap state initial placeholders
  state.activeRoadmap = {
    title: idea.title,
    ideaId: idea.id,
    progress: 0,
    phases: []
  };

  let phaseIndex = 0;

  function streamNextPhase() {
    if (phaseIndex < mockPhasesData.length) {
      const data = mockPhasesData[phaseIndex];
      document.getElementById("roadmap-loader-text").innerText = data.loaderText;

      setTimeout(() => {
        // Build active state item
        const newPhase = {
          id: `phase-${phaseIndex + 1}`,
          title: data.title,
          milestone: data.milestone,
          duration: data.duration,
          status: phaseIndex === 0 ? "active" : "pending",
          tasks: data.tasks.map(t => ({ text: t, checked: false }))
        };
        state.activeRoadmap.phases.push(newPhase);

        // Render phase block
        appendPhaseToUI(newPhase, phaseIndex);

        phaseIndex++;
        streamNextPhase();
      }, 1500); // 1.5s delay to represent streaming AI outputs
    } else {
      // Stream finished! Hide loader
      loader.style.display = "none";
      
      // Reward XP points for launching first roadmap
      if (!state.currentUser.badges.includes("Roadmap Builder")) {
        state.currentUser.badges.push("Roadmap Builder");
        state.currentUser.xp += 100;
      }
      
      saveState();
      updateProfileDisplay();
      updateDashboardViews();
    }
  }

  streamNextPhase();
}

function appendPhaseToUI(phase, idx) {
  const container = document.getElementById("roadmap-phases-container");
  if (!container) return;

  const phaseDiv = document.createElement("div");
  phaseDiv.id = `ui-phase-card-${idx}`;
  phaseDiv.className = `stream-phase ${phase.status === 'completed' ? 'completed-phase' : phase.status === 'active' ? 'active-phase' : ''}`;
  
  let taskRows = phase.tasks.map((task, taskIdx) => `
    <div class="stream-task-item">
      <label class="checkbox-container">
        <input type="checkbox" ${task.checked ? 'checked' : ''} onchange="toggleRoadmapTask(${idx}, ${taskIdx}, this)">
        <span class="checkmark"></span>
      </label>
      <span class="task-text">${task.text}</span>
    </div>
  `).join('');

  phaseDiv.innerHTML = `
    <div class="card" style="margin-bottom: 12px; background: var(--surface-white);">
      <div class="stream-phase-header">
        <div>
          <h3>${phase.title}</h3>
          <p style="font-size:12px; color: var(--text-muted); margin-top:2px;">Milestone: <strong>${phase.milestone}</strong></p>
        </div>
        <span class="duration badge badge-indigo">${phase.duration}</span>
      </div>
      <div class="stream-task-list">
        ${taskRows}
      </div>
      <div style="margin-top: 14px; display: flex; gap:10px; border-top: 1px solid var(--border-color-light); padding-top: 12px;">
        <input type="text" class="form-input" style="font-size:12px; padding: 6px 10px;" placeholder="Add custom step details or notebook details...">
        <button class="btn btn-secondary" style="padding:6px 12px; font-size:12px;" onclick="alert('Note added to milestone profile!')">Save Notes</button>
      </div>
    </div>
  `;

  container.appendChild(phaseDiv);
}

function toggleRoadmapTask(phaseIdx, taskIdx, checkbox) {
  // Update state variables
  const phase = state.activeRoadmap.phases[phaseIdx];
  phase.tasks[taskIdx].checked = checkbox.checked;

  // Check if all tasks in this phase are complete
  const allTasksDone = phase.tasks.every(t => t.checked);
  const phaseCard = document.getElementById(`ui-phase-card-${phaseIdx}`);
  
  if (allTasksDone) {
    phase.status = "completed";
    if (phaseCard) {
      phaseCard.className = "stream-phase completed-phase";
    }
    
    // Complete milestone and update next phase to active
    if (phaseIdx + 1 < state.activeRoadmap.phases.length) {
      const nextPhase = state.activeRoadmap.phases[phaseIdx + 1];
      if (nextPhase.status === "pending") {
        nextPhase.status = "active";
        const nextCard = document.getElementById(`ui-phase-card-${phaseIdx + 1}`);
        if (nextCard) {
          nextCard.className = "stream-phase active-phase";
        }
      }
    }
    
    // Reward XP milestone
    state.currentUser.xp += 50;
    alert(`Milestone Unlocked: ${phase.milestone}! You earned 50 XP!`);
  } else {
    phase.status = phase.tasks.some(t => t.checked) ? "active" : "pending";
    if (phaseCard) {
      phaseCard.className = `stream-phase ${phase.status === 'active' ? 'active-phase' : ''}`;
    }
  }

  // Calculate overall roadmap progress
  const totalTasks = state.activeRoadmap.phases.reduce((sum, p) => sum + p.tasks.length, 0);
  const completedTasks = state.activeRoadmap.phases.reduce((sum, p) => sum + p.tasks.filter(t => t.checked).length, 0);
  state.activeRoadmap.progress = Math.round((completedTasks / totalTasks) * 100);

  saveState();
  updateProfileDisplay();
  updateDashboardViews();
}

function simulateExport() {
  alert("Success! PDF export complete. Your roadmap has been saved locally as 'EntreSkillHub_Plan.pdf'.");
}

// --- FEATURE: LEARNING LIBRARY ---
function getCourseCoverHTML(res) {
  // Define themes
  const themes = {
    business: { grad: 'linear-gradient(135deg, #3B82F6, #1D4ED8)', icon: '💼' },
    finance: { grad: 'linear-gradient(135deg, #10B981, #059669)', icon: '💰' },
    marketing: { grad: 'linear-gradient(135deg, #EC4899, #BE185D)', icon: '📣' },
    food: { grad: 'linear-gradient(135deg, #F59E0B, #D97706)', icon: '🍞' },
    crafts: { grad: 'linear-gradient(135deg, #8B5CF6, #6D28D9)', icon: '✂️' },
    digital: { grad: 'linear-gradient(135deg, #06B6D4, #0891B2)', icon: '💻' },
    teaching: { grad: 'linear-gradient(135deg, #6366F1, #4338CA)', icon: '🎓' },
    beauty: { grad: 'linear-gradient(135deg, #F43F5E, #BE123C)', icon: '💅' },
    agri: { grad: 'linear-gradient(135deg, #10B981, #065F46)', icon: '🍄' },
    photography: { grad: 'linear-gradient(135deg, #6B7280, #374151)', icon: '📷' }
  };

  const theme = themes[res.category] || { grad: 'linear-gradient(135deg, #4F46E5, #3730A3)', icon: '📄' };
  
  // Custom SVG paths for some top courses to make them look ultra realistic
  let svgPath = '';
  
  if (res.id === 1) { // Cost calculator
    svgPath = `<rect x="65" y="30" width="70" height="90" rx="8" fill="none" stroke="white" stroke-width="4"/><rect x="77" y="42" width="46" height="20" rx="3" fill="white" fill-opacity="0.2"/><circle cx="83" cy="78" r="6" fill="white"/><circle cx="100" cy="78" r="6" fill="white"/><circle cx="117" cy="78" r="6" fill="white"/><circle cx="83" cy="98" r="6" fill="white"/><circle cx="100" cy="98" r="6" fill="white"/><circle cx="117" cy="98" r="6" fill="white"/>`;
  } else if (res.id === 3) { // WhatsApp phone
    svgPath = `<rect x="70" y="25" width="60" height="100" rx="10" fill="none" stroke="white" stroke-width="4"/><line x1="90" y1="115" x2="110" y2="115" stroke="white" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="70" r="18" fill="none" stroke="white" stroke-width="3"/><path d="M93 73 a 10 10 0 0 1 12 -8" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M102 78 l3 3" stroke="white" stroke-width="3" stroke-linecap="round"/>`;
  } else if (res.id === 5) { // GST shield
    svgPath = `<path d="M100 25 L140 40 V85 C140 110 120 125 100 130 C80 125 60 110 60 85 V40 L100 25 Z" fill="none" stroke="white" stroke-width="4" stroke-linejoin="round"/><text x="100" y="90" fill="white" font-family="Inter" font-size="20" font-weight="800" text-anchor="middle">GST</text>`;
  } else if (res.id === 7) { // Pricing tags
    svgPath = `<path d="M75 40 L115 40 L135 60 L105 90 L65 70 Z" fill="none" stroke="white" stroke-width="4" stroke-linejoin="round"/><circle cx="90" cy="55" r="5" fill="white"/><path d="M100 105 L130 75 M115 110 L135 90" stroke="white" stroke-width="3" stroke-linecap="round"/>`;
  } else if (res.id === 15) { // Mudra bank/loan
    svgPath = `<path d="M60 105 H140 M70 105 V60 M90 105 V60 M110 105 V60 M130 105 V60 M100 25 L60 50 H140 Z" fill="none" stroke="white" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="83" r="8" fill="none" stroke="white" stroke-width="2"/><text x="100" y="88" fill="white" font-family="Inter" font-size="10" font-weight="700" text-anchor="middle">₹</text>`;
  } else if (res.id === 9) { // Fabric / Threads
    svgPath = `<path d="M60 45 C 80 45, 80 85, 100 85 C 120 85, 120 45, 140 45" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/><path d="M60 65 C 80 65, 80 105, 100 105 C 120 105, 120 65, 140 65" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/><path d="M60 85 C 80 85, 80 125, 100 125 C 120 125, 120 85, 140 85" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>`;
  } else if (res.id === 11) { // Food packaging box
    svgPath = `<path d="M100 25 L140 45 L100 65 L60 45 Z" fill="none" stroke="white" stroke-width="4" stroke-linejoin="round"/><path d="M60 45 V95 L100 115 V65 Z" fill="none" stroke="white" stroke-width="4" stroke-linejoin="round"/><path d="M140 45 V95 L100 115" fill="none" stroke="white" stroke-width="4" stroke-linejoin="round"/>`;
  } else if (res.id === 13) { // Spotlight / Home studio
    svgPath = `<circle cx="100" cy="55" r="22" fill="none" stroke="white" stroke-width="4"/><path d="M75 115 L100 77 L125 115 M100 77 V120" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M85 55 h30 M100 40 v30" stroke="white" stroke-width="2"/>`;
  } else if (res.id === 17) { // Mushroom / Temperature
    svgPath = `<path d="M70 85 C70 45 130 45 130 85 Z" fill="none" stroke="white" stroke-width="4"/><path d="M90 85 V110 C90 115 110 115 110 110 V85" fill="none" stroke="white" stroke-width="4"/><circle cx="100" cy="65" r="3" fill="white"/><circle cx="85" cy="75" r="3" fill="white"/><circle cx="115" cy="75" r="3" fill="white"/>`;
  } else if (res.id === 20) { // Freelance contract document
    svgPath = `<rect x="65" y="30" width="70" height="90" rx="5" fill="none" stroke="white" stroke-width="4"/><line x1="77" y1="50" x2="123" y2="50" stroke="white" stroke-width="3"/><line x1="77" y1="70" x2="123" y2="70" stroke="white" stroke-width="3"/><line x1="77" y1="90" x2="105" y2="90" stroke="white" stroke-width="3"/><circle cx="118" cy="93" r="6" fill="white"/>`;
  } else {
    // Default nice abstract geometric layout with category emoji inside it
    svgPath = `<circle cx="100" cy="75" r="32" fill="white" fill-opacity="0.15" stroke="white" stroke-width="2" stroke-dasharray="4 4"/><text x="100" y="87" font-size="36" text-anchor="middle">${theme.icon}</text>`;
  }

  return `
    <div class="resource-cover-graphic" style="width: 100%; height: 100%; background: ${theme.grad}; display:flex; align-items:center; justify-content:center; position:relative;">
      <svg width="200" height="150" viewBox="0 0 200 150" style="display:block;">
        ${svgPath}
      </svg>
    </div>
  `;
}

function renderLearningResources() {
  const container = document.getElementById("learning-resources-list");
  if (!container) return;

  container.innerHTML = RESOURCES_DATABASE.map(res => {
    const badgeColor = res.type === "video" ? "badge-red" : res.type === "article" ? "badge-indigo" : "badge-green";
    
    return `
      <div class="card resource-card card-hover" data-type="${res.type}" onclick="openResourceViewer(${res.id})" style="cursor:pointer;">
        <div class="resource-media-placeholder ${res.type === 'video' ? 'video' : ''}" style="padding: 0;">
          <span class="badge ${badgeColor} resource-type-badge">${res.type.toUpperCase()}</span>
          ${getCourseCoverHTML(res)}
        </div>
        <h4 style="font-size: 15px; font-weight:700; color: var(--text-primary); margin-bottom:8px;">${res.title}</h4>
        <p style="font-size: 13px; color: var(--text-muted); line-height: 1.5; margin-bottom: 16px; flex:1;">${res.desc}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-color-light); padding-top:12px; margin-top:auto;">
          <span style="font-size:12px; color: var(--text-light); font-weight:500;">${res.duration}</span>
          <button class="btn btn-primary" style="padding:6px 12px; font-size:12px;" onclick="event.stopPropagation(); completeResource(${res.id}, this)">
            ${res.completed ? 'Completed' : 'Mark Done'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}


function completeResource(resId, button) {
  const res = RESOURCES_DATABASE.find(r => r.id === resId);
  if (!res) return;

  if (!res.completed) {
    res.completed = true;
    if (button) button.innerText = "Completed";
    
    // Reward XP points
    state.currentUser.xp += 20;
    saveState();
    updateProfileDisplay();
    updateDashboardViews();
    alert("Resource completed! You earned 20 XP.");
  }
}

// --- RESOURCE DETAIL MODAL VIEWER ---
let activeResourceId = null;
let activeArticleId = null;
let activeArticlePage = 1;
let videoTimerInterval = null;

function openResourceViewer(resId) {
  activeResourceId = resId;
  const res = RESOURCES_DATABASE.find(r => r.id === resId);
  if (!res) return;

  document.getElementById("resource-modal-title").innerText = res.title;
  document.getElementById("resource-modal-badge").innerText = res.category.toUpperCase();

  const modalBody = document.getElementById("resource-modal-body");
  const actionBtn = document.getElementById("resource-modal-action-btn");

  // Reset any running video timer
  if (videoTimerInterval) {
    clearInterval(videoTimerInterval);
    videoTimerInterval = null;
  }

  // Update complete button text
  if (res.completed) {
    actionBtn.innerText = "Completed (20 XP Claimed)";
    actionBtn.disabled = true;
    actionBtn.style.opacity = "0.6";
  } else {
    actionBtn.innerText = "Mark Completed & Earn 20 XP";
    actionBtn.disabled = false;
    actionBtn.style.opacity = "1";
  }

  if (res.type === "video") {
    modalBody.innerHTML = `
      <div class="mock-video-player" id="video-player-box">
        <div class="video-play-center-btn" id="video-play-btn" onclick="startMockVideoPlay()">▶</div>
        <div id="video-player-message" style="margin-top: 15px; font-weight:600; text-shadow:0 2px 4px rgba(0,0,0,0.5);">Click Play to Start Training Video</div>
        <div class="video-timeline">
          <div class="video-timeline-fill" id="video-timeline-fill"></div>
        </div>
        <div class="mock-video-controls">
          <span id="video-time-elapsed">0:00</span>
          <span>${res.duration}</span>
        </div>
      </div>
      <p style="margin-top: 16px; font-size:14px; color: var(--text-secondary);">${res.desc}</p>
    `;
  } else if (res.type === "article") {
    activeArticleId = res.id;
    activeArticlePage = 1;
    renderArticlePage();
  } else if (res.type === "checklist") {
    modalBody.innerHTML = `
      <div class="worksheet-form">
        <p style="font-size:14.5px; color: var(--text-secondary); margin-bottom: 10px;">Complete this interactive worksheet to submit your answers directly to your dashboard tracking log.</p>
        <div class="form-group">
          <label class="form-label" style="font-size:12px;">Q1: What is the primary product/service you will sell?</label>
          <textarea class="worksheet-textarea" id="ws-q1" placeholder="e.g. Customized home-baked birthday cakes for kids"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label" style="font-size:12px;">Q2: Who are your primary target customers?</label>
          <textarea class="worksheet-textarea" id="ws-q2" placeholder="e.g. Parents of children aged 2-10 in my local residential area"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label" style="font-size:12px;">Q3: What makes your business better than local retail shops?</label>
          <textarea class="worksheet-textarea" id="ws-q3" placeholder="e.g. Organic healthy ingredients, low sugar recipes, and custom name styled decorations"></textarea>
        </div>
        <button class="btn btn-green" style="width:100%;" onclick="submitWorksheetForm()">Submit Worksheet Answers</button>
      </div>
    `;
  }

  document.getElementById("resource-modal").classList.add("show");
}

function renderArticlePage() {
  const modalBody = document.getElementById("resource-modal-body");
  if (!modalBody) return;
  
  const pages = ARTICLE_CONTENT_DB[activeArticleId] || ARTICLE_CONTENT_DB["default"];
  const pageContent = pages[activeArticlePage - 1] || pages[0];
  
  modalBody.innerHTML = `
    <div class="article-content">
      ${pageContent}
    </div>
    <div class="article-pagination">
      <button class="pagination-btn ${activeArticlePage === 1 ? 'active' : ''}" onclick="switchArticlePage(1)">Page 1</button>
      <button class="pagination-btn ${activeArticlePage === 2 ? 'active' : ''}" onclick="switchArticlePage(2)">Page 2</button>
    </div>
  `;
  
  modalBody.scrollTop = 0;
}

function switchArticlePage(pageNum) {
  activeArticlePage = pageNum;
  renderArticlePage();
}

function startMockVideoPlay() {
  const playBtn = document.getElementById("video-play-btn");
  const msg = document.getElementById("video-player-message");
  const fill = document.getElementById("video-timeline-fill");
  const time = document.getElementById("video-time-elapsed");

  playBtn.style.display = "none";
  msg.innerText = "📺 Video Playing: Training Lesson in Progress...";

  let pct = 0;
  videoTimerInterval = setInterval(() => {
    pct += 10;
    fill.style.width = `${pct}%`;
    
    const sec = Math.round((pct / 100) * 10);
    time.innerText = `0:${sec < 10 ? '0' + sec : sec}`;

    if (pct >= 100) {
      clearInterval(videoTimerInterval);
      videoTimerInterval = null;
      msg.innerText = "✓ Training Video Finished! Click below to claim your XP.";
      alert("You have completed watching the training video! You can now mark it done.");
    }
  }, 500);
}

function closeResourceModal(event) {
  if (event && event.target !== document.getElementById("resource-modal")) return;
  document.getElementById("resource-modal").classList.remove("show");
  
  if (videoTimerInterval) {
    clearInterval(videoTimerInterval);
    videoTimerInterval = null;
  }
}

function markActiveResourceComplete() {
  const res = RESOURCES_DATABASE.find(r => r.id === activeResourceId);
  if (!res) return;

  res.completed = true;
  state.currentUser.xp += 20;

  saveState();
  updateProfileDisplay();
  updateDashboardViews();
  renderLearningResources();

  closeResourceModal();
  alert("Congratulations! Resource completed. 20 XP credited to your profile.");
}

function submitWorksheetForm() {
  const q1 = document.getElementById("ws-q1").value.trim();
  const q2 = document.getElementById("ws-q2").value.trim();
  const q3 = document.getElementById("ws-q3").value.trim();

  if (!q1 || !q2 || !q3) {
    alert("Please fill in all questions before submitting!");
    return;
  }

  markActiveResourceComplete();
  alert("Worksheet answers saved successfully to your business profile!");
}


function filterResources() {
  const type = document.getElementById("learn-type-filter").value;
  const cards = document.querySelectorAll("#learning-resources-list .resource-card");

  cards.forEach(card => {
    const cardType = card.getAttribute("data-type");
    if (type === "all" || cardType === type) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

// --- FEATURE: MENTOR DIRECTORY ---
function renderMentorsList() {
  const container = document.getElementById("mentor-directory-list");
  if (!container) return;

  container.innerHTML = MENTORS_DATABASE.map(mentor => `
    <div class="card mentor-card card-hover" data-expertise="${mentor.expertise[0].toLowerCase()}">
      <div class="mentor-avatar">${mentor.name.charAt(0)}</div>
      <h3 class="mentor-name">${mentor.name}</h3>
      <p class="mentor-title">${mentor.title}</p>
      <div class="mentor-rating">★ ${mentor.rating} (${mentor.reviews} reviews)</div>
      
      <div class="mentor-tags">
        ${mentor.tags.map(t => `<span class="badge badge-indigo" style="font-size:11px;">${t}</span>`).join('')}
      </div>
      
      <p style="font-size: 13px; color: var(--text-muted); line-height: 1.5; margin-bottom:20px; min-height:60px;">${mentor.bio}</p>
      <button class="btn btn-primary" style="width:100%;" onclick="openBookingModal('${mentor.name}')">Book Session</button>
    </div>
  `).join('');
}

function filterMentors() {
  const val = document.getElementById("mentor-expertise-filter").value;
  const cards = document.querySelectorAll("#mentor-directory-list .mentor-card");

  cards.forEach(card => {
    const cardExp = card.getAttribute("data-expertise");
    if (val === "all" || cardExp.includes(val)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function openBookingModal(mentorName) {
  state.activeBookingMentor = mentorName;
  document.getElementById("booking-modal-title").innerText = `Book Session with ${mentorName}`;
  document.getElementById("booking-modal").classList.add("show");
}

function closeBookingModal(event) {
  if (event && event.target !== document.getElementById("booking-modal")) return;
  document.getElementById("booking-modal").classList.remove("show");
  
  // Clear slots styling
  const slots = document.querySelectorAll(".slot-item");
  slots.forEach(s => s.classList.remove("selected"));
}

function selectSlot(element) {
  const slots = document.querySelectorAll(".slot-item");
  slots.forEach(s => s.classList.remove("selected"));
  element.classList.add("selected");
}

function confirmBooking() {
  const selectedSlot = document.querySelector(".slot-item.selected");
  const dateVal = document.getElementById("booking-date").value;

  if (!selectedSlot) {
    alert("Please select a time slot!");
    return;
  }
  if (!dateVal) {
    alert("Please select a date!");
    return;
  }

  // Session booked successfully! Close modal and reward XP
  closeBookingModal();
  state.currentUser.xp += 15;
  saveState();
  updateProfileDisplay();
  updateDashboardViews();
  
  alert(`Session booked successfully with ${state.activeBookingMentor} on ${dateVal} at ${selectedSlot.innerText}! A calendar link has been sent.`);
}

// --- FEATURE: COMMUNITY FORUM ---
function renderForumThreads() {
  const container = document.getElementById("forum-threads-list");
  if (!container) return;

  container.innerHTML = FORUM_THREADS.map(thread => `
    <div class="card thread-card">
      <div class="thread-votes">
        <button class="vote-btn" onclick="upvoteThread(${thread.id})">▲</button>
        <span class="vote-count" id="vote-count-${thread.id}">${thread.votes}</span>
      </div>
      <div class="thread-content-area">
        <div class="thread-title-row">
          <span class="badge badge-indigo">${thread.category.toUpperCase()}</span>
          <h4 class="thread-title-text">${thread.title}</h4>
        </div>
        <p class="thread-body-text">${thread.body}</p>
        
        ${thread.verifiedAnswer ? `
          <div style="background-color: var(--accent-green-light); border-left: 4px solid var(--accent-green); padding: 12px; border-radius: var(--radius-md); margin: 12px 0 16px;">
            <p style="font-size: 13px; color: var(--accent-green-dark); font-weight:700; margin-bottom:4px;">✓ Verified Mentor Response:</p>
            <p style="font-size: 13.5px; color: var(--text-secondary); font-style:italic;">"${thread.verifiedAnswer}"</p>
          </div>
        ` : ''}

        <div class="thread-meta-row">
          <span>Posted by <strong class="thread-author">${thread.author}</strong></span>
          <span>●</span>
          <span>${thread.replies} replies</span>
          <span>●</span>
          <button class="btn btn-secondary" style="padding: 4px 10px; font-size:11px;" onclick="alert('Replies thread view coming soon!')">Reply</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderForumLeaderboard() {
  const container = document.getElementById("forum-leaderboard");
  const dashboardContainer = document.getElementById("dashboard-leaderboard");
  if (!container) return;

  const data = [
    { rank: 1, name: "Meera Deshmukh", xp: "890 XP", class: "rank-top" },
    { rank: 2, name: "Amit Patel", xp: "620 XP", class: "rank-top" },
    { rank: 3, name: "Priya Sharma", xp: "540 XP", class: "rank-top" },
    { rank: 4, name: "Rakesh Kumar", xp: "350 XP", class: "" }
  ];

  const html = data.map(item => `
    <div class="leaderboard-row">
      <span class="rank ${item.class}">${item.rank}</span>
      <div class="avatar-small">${item.name.charAt(0)}</div>
      <span class="leaderboard-name">${item.name}</span>
      <span class="leaderboard-xp">${item.xp}</span>
    </div>
  `).join('');

  container.innerHTML = html;
  if (dashboardContainer) dashboardContainer.innerHTML = html;
}

function openThreadComposer() {
  document.getElementById("forum-modal").classList.add("show");
}

function closeForumModal(event) {
  if (event && event.target !== document.getElementById("forum-modal")) return;
  document.getElementById("forum-modal").classList.remove("show");
}

function submitForumPost(event) {
  event.preventDefault();
  const title = document.getElementById("forum-post-title").value;
  const body = document.getElementById("forum-post-body").value;
  const category = document.getElementById("forum-post-category").value;

  const newPost = {
    id: FORUM_THREADS.length + 1,
    title: title,
    body: body,
    author: state.currentUser.name,
    category: category,
    votes: 1,
    replies: 0,
    verifiedAnswer: ""
  };

  FORUM_THREADS.unshift(newPost); // Add to top
  closeForumModal();
  
  // Clear inputs
  document.getElementById("forum-post-title").value = "";
  document.getElementById("forum-post-body").value = "";

  // Reward XP
  state.currentUser.xp += 50;
  saveState();
  updateProfileDisplay();
  updateDashboardViews();

  renderForumThreads();
  alert("Post published successfully! You earned 50 XP.");
}

function upvoteThread(id) {
  const thread = FORUM_THREADS.find(t => t.id === id);
  if (!thread) return;

  thread.votes++;
  const label = document.getElementById(`vote-count-${id}`);
  if (label) label.innerText = thread.votes;
  
  saveState();
}

// --- FEATURE: CHAT SUPPORT BOT ---
function handleChatKeyPress(event) {
  if (event.key === "Enter") {
    sendChatMessage();
  }
}

function sendChatMessage() {
  const input = document.getElementById("chat-input-field");
  const val = input.value.trim();
  if (!val) return;

  const box = document.getElementById("chat-messages-box");

  // Append user message
  const userMsg = document.createElement("div");
  userMsg.className = "chat-message user";
  userMsg.innerText = val;
  box.appendChild(userMsg);

  input.value = "";

  // Scroll to bottom
  box.scrollTop = box.scrollHeight;

  // Show bot typing reply
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "chat-message bot";
    botMsg.innerText = generateBotResponse(val);
    box.appendChild(botMsg);
    box.scrollTop = box.scrollHeight;
  }, 1000);
}

function generateBotResponse(input) {
  const text = input.toLowerCase();
  if (text.includes("license") || text.includes("register") || text.includes("legal")) {
    return "To register a micro-business in India, get a basic Udyam Registration (free online). For food products, an FSSAI basic registration is mandatory. For home offices with no helpers, local municipal rules generally do not charge business commercial rates.";
  }
  if (text.includes("marketing") || text.includes("customer") || text.includes("sell")) {
    return "Try bootstrapping marketing: 1) Create a Google Business Profile so local residents find you. 2) Set up a catalog on WhatsApp Business. 3) Ask your first 5 customers to write positive reviews to rank higher.";
  }
  if (text.includes("bakery") || text.includes("cook")) {
    return "Bakeries are highly profitable micro-enterprises. Focus on high-margin products like customized birthday cakes or organic multigrain breads. Startup equipment includes an OTG oven (₹5,000), baking trays, and standard packaging.";
  }
  return "That is a great entrepreneurial question. Focus on validating your customer demand before investing in machinery. You can also book a calendar call with our verified mentors: Meera Deshmukh or Rajesh Varma.";
}

// --- FEATURE: CALENDAR VIEW ---
function renderCalendar() {
  const grid = document.getElementById("calendar-days-grid");
  const monthLabel = document.getElementById("calendar-month-year");
  if (!grid) return;

  monthLabel.innerText = "June 2026";
  
  // Construct grid: 7 days label, followed by cells
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let html = dayNames.map(d => `<div class="calendar-day-label">${d}</div>`).join('');

  // Let's draw 35 cells representing June 2026 (June 1st is Monday)
  // Shift days: Monday starts at index 1.
  for (let i = 0; i < 35; i++) {
    const dayNumber = i; // Day relative to June
    if (dayNumber >= 1 && dayNumber <= 30) {
      const isToday = (dayNumber === 1); // Mock today is June 1st
      
      let eventsHTML = "";
      if (dayNumber === 5) eventsHTML = `<div class="calendar-event-dot" title="Mentor Session with Meera"></div>`;
      if (dayNumber === 12) eventsHTML = `<div class="calendar-event-dot green" title="Submit Phase 2 Project"></div>`;
      
      html += `
        <div class="calendar-cell current-month ${isToday ? 'today' : ''}">
          <span class="day-number">${dayNumber}</span>
          ${eventsHTML}
        </div>
      `;
    } else {
      // Empty buffer days
      const padNum = dayNumber <= 0 ? 31 + dayNumber : dayNumber - 30;
      html += `
        <div class="calendar-cell" style="opacity: 0.4;">
          <span class="day-number">${padNum}</span>
        </div>
      `;
    }
  }

  grid.innerHTML = html;
}

// --- FEATURE: FAQS ACCORDION ---
function renderFAQs() {
  const container = document.getElementById("faq-accordion-list");
  if (!container) return;

  const faqs = [
    { q: "What is EntreSkill Hub?", a: "EntreSkill Hub is a platform designed to help skilled individuals (bakers, tailors, developers) turn their skills into structured micro-businesses. We provide AI roadmaps, mentor connections, and learning libraries." },
    { q: "Is the AI Roadmap Generator free?", a: "Yes, creating roadmaps and checking off milestones is completely free for all registered users on the platform." },
    { q: "How do I book a call with a mentor?", a: "Go to the Mentors tab in the sidebar, select a mentor that fits your business category, click 'Book Session' and choose an available time slot." }
  ];

  container.innerHTML = faqs.map((faq, idx) => `
    <div class="faq-item" id="faq-item-${idx}">
      <div class="faq-question" onclick="toggleFaq(${idx})">
        <span>${faq.q}</span>
        <span>▼</span>
      </div>
      <div class="faq-answer">
        <p>${faq.a}</p>
      </div>
    </div>
  `).join('');
}

function toggleFaq(idx) {
  const item = document.getElementById(`faq-item-${idx}`);
  item.classList.toggle("active");
}

// --- FEATURE: JOB PORTAL ---
function renderJobsList() {
  const container = document.getElementById("jobs-list-container");
  if (!container) return;

  container.innerHTML = JOBS_DATABASE.map(job => `
    <div class="card job-card card-hover">
      <div class="job-info">
        <h4>${job.title}</h4>
        <div class="job-details">
          <span>🏢 ${job.company}</span>
          <span>📍 ${job.location}</span>
          <span>💰 ${job.salary}</span>
        </div>
      </div>
      <button class="btn btn-primary" onclick="alert('Applied successfully! Your profile has been sent to ${job.company}.')">Apply</button>
    </div>
  `).join('');
}

// --- FEATURE: SUBMIT PROJECT ---
function handleSubmitProject(event) {
  event.preventDefault();
  const name = document.getElementById("project-title").value;
  const milestone = document.getElementById("project-milestone").value;

  alert(`Success! Project '${name}' submitted for review. An Administrator will review the evidence and approve the milestone shortly.`);
  document.getElementById("project-title").value = "";
  switchView("dashboard");
}

// --- FEATURE: ADMIN VERIFICATION QUEUES ---
function renderAdminQueues() {
  // Static queues are hardcoded in HTML for simulation.
  // We provide functional click handlers below:
}

function approveMentor(id) {
  alert("Mentor request approved successfully! Notification sent.");
  document.getElementById(`admin-mentor-row-${id}`).style.display = "none";
}

function rejectMentor(id) {
  alert("Mentor request rejected.");
  document.getElementById(`admin-mentor-row-${id}`).style.display = "none";
}

function approveResource(id) {
  alert("Training resource approved and added to active Learning Library.");
  document.getElementById(`admin-res-row-${id}`).style.display = "none";
}

function rejectResource(id) {
  alert("Resource rejected.");
  document.getElementById(`admin-res-row-${id}`).style.display = "none";
}

// --- GLOBAL SEARCH ---
function handleGlobalSearch(value) {
  const query = value.toLowerCase().trim();
  if (!query) {
    // Reset view visibility
    return;
  }
  // Simulated search notice
  console.log(`Global search triggered for: ${query}`);
}
