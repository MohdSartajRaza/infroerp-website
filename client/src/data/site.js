// All website text lives in this one file. Change names, phone numbers,
// prices and features here; you do not need to touch the page code.

export const brand = {
  name: 'InfroERP',
  company: 'Infrobyte',
  tagline: 'Billing, GST, stock and accounts in one software',
  // Defaults. The live values are edited in Admin > Settings.
  phone: '+91 73108 80215',
  whatsapp: '',
  email: 'info@infrobyte.com',
  supportEmail: 'info@infrobyte.com',
  address: 'Bareilly, Uttar Pradesh, India 243122',
  hours: 'Mon to Sat, 10:00 am to 7:00 pm',
};

export const products = [
  {
    slug: 'billing-gst-software',
    icon: 'receipt',
    name: 'Billing & GST Software',
    short: 'Fast GST invoices, e-invoice, e-way bill and return-ready reports.',
    headline: 'Make a GST bill in seconds, and file returns without re-typing',
    intro:
      'Create tax invoices from the keyboard, print or share them on WhatsApp, and keep every sale ready for your GST returns. Built for shops, wholesalers and distributors who bill all day.',
    features: [
      ['Keyboard-first invoicing', 'Search items by name, code or barcode and finish a bill without touching the mouse.'],
      ['GST done for you', 'HSN codes, tax slabs, round-off and place of supply are filled in on every invoice.'],
      ['E-invoice and e-way bill', 'Generate IRN, QR code and e-way bill from the bill screen itself.'],
      ['Return-ready reports', 'GSTR-1, GSTR-3B and HSN summaries, with a list of entries that need correction.'],
      ['Invoice formats', 'A4, A5 and thermal formats with your logo, terms and bank details.'],
      ['Share and collect', 'Send bills as PDF on WhatsApp or email and add a payment QR to every invoice.'],
      ['Quotations and orders', 'Turn a quotation into a sales order, challan and invoice without re-entry.'],
      ['Party-wise pricing', 'Different rates, discounts and schemes for different customers.'],
    ],
    suits: ['Retail shops', 'Wholesalers', 'Distributors', 'Traders', 'Service businesses'],
    faqs: [
      ['Can I use my existing invoice format?', 'Yes. Formats can be adjusted for paper size, logo, columns and terms, and we help set yours up during onboarding.'],
      ['Does it work for composition dealers?', 'Yes. You can set the business as regular or composition, and the invoice type and reports follow that setting.'],
    ],
  },
  {
    slug: 'pharmacy-software',
    icon: 'pill',
    name: 'Pharmacy Software',
    short: 'Batch and expiry tracking, salt search and reorder for medical stores.',
    headline: 'Run your medical store by batch, expiry and salt',
    intro:
      'Software for chemists, pharma distributors and hospital pharmacies. Bill by batch, find substitutes by salt, and catch near-expiry stock while it can still be sold or returned.',
    features: [
      ['Batch and expiry control', 'Every strip is tracked by batch. Billing picks the earliest expiry first.'],
      ['Near-expiry alerts', 'See what expires in 30, 60 and 90 days and raise supplier returns on time.'],
      ['Salt and substitute search', 'Find alternatives with the same composition when a brand is out of stock.'],
      ['Schedule H and narcotic registers', 'Keep doctor and patient details against restricted drugs.'],
      ['Reorder and shortage list', 'Purchase suggestions from real sales, minimum levels and pending orders.'],
      ['Purchase import', 'Bring in distributor purchase bills from a file instead of typing every line.'],
      ['Expiry and breakage claims', 'Raise and track claims against suppliers with batch details.'],
      ['Patient history and refills', 'See past purchases of a patient and remind them when a refill is due.'],
    ],
    suits: ['Medical stores', 'Pharma distributors', 'Pharmacy chains', 'Hospital pharmacies', 'C&F agents'],
    faqs: [
      ['Can I manage more than one store?', 'Yes. Multi-store editions give each branch its own stock and billing with combined reports for the owner.'],
      ['Can loose tablets be billed?', 'Yes. Items can be sold in strips or loose units with the rate worked out automatically.'],
    ],
  },
  {
    slug: 'accounting-inventory-software',
    icon: 'ledger',
    name: 'Accounting & Inventory Software',
    short: 'Ledgers, outstanding, bank reconciliation and stock across godowns.',
    headline: 'Accounts and stock that update the moment you bill',
    intro:
      'One entry updates the party ledger, the stock register and the tax report together. Know what you are owed, what you owe and what is on the shelf at any time.',
    features: [
      ['Complete books', 'Ledgers, day book, cash and bank books, trial balance, P&L and balance sheet.'],
      ['Outstanding and reminders', 'Bill-wise receivables and payables with ageing and payment reminders.'],
      ['Bank reconciliation', 'Match your books against the bank statement and spot missing entries.'],
      ['Multi-godown stock', 'Stock by location with transfers, and valuation by FIFO or average cost.'],
      ['Reorder levels', 'Minimum and maximum levels per item with a ready purchase list.'],
      ['Barcode and labels', 'Design and print barcode labels and use scanners at purchase and sale.'],
      ['Credit limits', 'Stop or warn at billing when a customer crosses the allowed credit.'],
      ['Dead stock and movement', 'Fast, slow and non-moving item reports so cash is not stuck on shelves.'],
    ],
    suits: ['Traders', 'Distributors', 'Manufacturers', 'Accountants', 'Multi-branch businesses'],
    faqs: [
      ['Can my accountant work on the same data?', 'Yes. Create a separate login for your accountant with access only to the screens they need.'],
      ['Can I bring data from my old software?', 'Masters and opening balances can be imported from Excel. Ask us about your current software during the demo.'],
    ],
  },
  {
    slug: 'pos-retail-software',
    icon: 'pos',
    name: 'POS & Retail Software',
    short: 'Quick counter billing with barcode, offers, loyalty and multi-store control.',
    headline: 'Keep the queue moving at every counter',
    intro:
      'Touch and barcode billing for supermarkets, garment stores, electronics shops and restaurants. Handle offers, returns and multiple payment modes without slowing the cashier down.',
    features: [
      ['Barcode billing', 'Scan and bill. Weighing-scale barcodes and loose items are supported.'],
      ['Offers and schemes', 'Buy-one-get-one, slab discounts, combo packs and happy-hour pricing.'],
      ['Multiple payment modes', 'Split a bill across cash, card, UPI and credit, and close the day with a tally.'],
      ['Loyalty and customers', 'Points, member pricing and purchase history against a mobile number.'],
      ['Size and colour matrix', 'Manage garments and footwear by size, colour and style.'],
      ['Multi-counter, multi-store', 'Every counter and branch feeds the same stock and sales reports.'],
      ['Returns and exchange', 'Credit notes and exchanges that keep stock and cash correct.'],
      ['Cashier control', 'User-wise rights, shift opening and closing, and a log of edited bills.'],
    ],
    suits: ['Supermarkets', 'Garment stores', 'Electronics', 'Bakeries and restaurants', 'Retail chains'],
    faqs: [
      ['Which printers and scanners work?', 'Common thermal printers, barcode scanners, cash drawers and weighing scales work. Tell us your models during the demo and we will confirm.'],
      ['Does billing work if the internet is down?', 'Yes. The counter keeps billing offline and syncs when the connection returns.'],
    ],
  },
];

export const highlights = [
  ['GST-ready', 'Invoices, e-invoice, e-way bill and returns'],
  ['One entry', 'Updates stock, ledger and tax together'],
  ['Works offline', 'Bill without internet, sync later'],
  ['Free demo', 'Shown on your own kind of business'],
];

export const reasons = [
  ['Bill faster', 'Keyboard and barcode billing built for busy counters.'],
  ['Stay GST compliant', 'Correct tax on every invoice and reports that match your returns.'],
  ['Know your stock', 'Batch, expiry, godown and reorder levels in real time.'],
  ['Collect on time', 'Outstanding lists, reminders and payment links for every party.'],
  ['Control from anywhere', 'Owner reports on mobile, with approvals and alerts.'],
  ['Grow without switching', 'Start with one counter, add users, branches and modules later.'],
];

export const platform = [
  ['barcode', 'Barcode management', 'Design labels, print in bulk and scan at purchase, sale and stock audit.'],
  ['import', 'Online purchase import', 'Load supplier invoices from a file and skip manual purchase entry.'],
  ['qr', 'Shop QR ordering', 'Customers scan your QR, see your items and send an order to your counter.'],
  ['link', 'Business-to-business orders', 'Receive orders from your retailers straight into a sales order.'],
  ['claim', 'Purchase and sale claims', 'Track expiry, breakage and rate-difference claims until they are settled.'],
  ['limit', 'Live credit limits', 'Warn or stop billing when a party crosses its credit days or amount.'],
  ['cloud', 'Cloud backup', 'Scheduled backups so a damaged computer never costs you your data.'],
  ['users', 'User rights and audit', 'Decide who can see, edit or delete, and review every change.'],
];

export const apps = [
  ['Owner app', 'Sales, stock, outstanding and cash position on your phone.'],
  ['Order app', 'Salesmen take orders in the field with live stock and rates.'],
  ['Retailer app', 'Your customers place repeat orders without calling.'],
  ['Delivery app', 'Assign deliveries, capture proof and collect payment.'],
];

export const payments = [
  ['Pay from the software', 'Prepare supplier payments in bulk and send them for approval.'],
  ['Collect by UPI and QR', 'Print a payment QR on every bill and mark it paid when money arrives.'],
  ['Automatic reconciliation', 'Match bank statements with your ledgers and clear entries in bulk.'],
];

export const industries = [
  { slug: 'pharma', name: 'Pharma & Medical', text: 'Batch, expiry, salt search and scheme billing for chemists and distributors.', product: 'pharmacy-software' },
  { slug: 'fmcg', name: 'FMCG Distribution', text: 'Route-wise orders, schemes, claims and van sales for distributors.', product: 'billing-gst-software' },
  { slug: 'retail', name: 'Retail & Supermarket', text: 'Barcode counters, offers, loyalty and multi-store stock.', product: 'pos-retail-software' },
  { slug: 'wholesale', name: 'Wholesale & Trading', text: 'Party-wise rates, credit control, outstanding and godown stock.', product: 'accounting-inventory-software' },
  { slug: 'manufacturing', name: 'Manufacturing', text: 'Bill of materials, production entries, job work and costing.', product: 'accounting-inventory-software' },
  { slug: 'garments', name: 'Garments & Footwear', text: 'Size and colour matrix, barcodes, exchange and season sales.', product: 'pos-retail-software' },
];

// TODO: these are sample prices. Replace them with your real price list.
export const plans = [
  {
    name: 'Starter',
    for: 'One shop, one computer',
    inr: 6900,
    usd: 149,
    features: ['1 user', 'GST billing and returns', 'Stock and expiry', 'Accounts and outstanding', 'Email support'],
  },
  {
    name: 'Standard',
    for: 'Growing shops and wholesalers',
    inr: 11900,
    usd: 249,
    popular: true,
    features: ['Up to 3 users', 'Everything in Starter', 'E-invoice and e-way bill', 'Barcode and labels', 'Owner mobile app', 'Phone support'],
  },
  {
    name: 'Professional',
    for: 'Distributors and busy counters',
    inr: 21900,
    usd: 449,
    features: ['Up to 10 users', 'Everything in Standard', 'Multi-godown', 'Order and delivery apps', 'Credit limits and claims', 'Priority support'],
  },
  {
    name: 'Enterprise',
    for: 'Chains and multi-branch',
    inr: null,
    usd: null,
    features: ['Unlimited users', 'Everything in Professional', 'Multi-store and head office', 'Custom reports', 'Data migration', 'Dedicated account manager'],
  },
];

export const faqs = [
  ['What is InfroERP?', 'InfroERP is business software from Infrobyte that handles billing, GST, inventory and accounting together, with editions for pharmacy, retail, wholesale and distribution.'],
  ['Who is it for?', 'Shops, medical stores, supermarkets, wholesalers, distributors and small manufacturers that want billing, stock and accounts in one place.'],
  ['How do I see a demo?', 'Fill in the demo form with your name, mobile number and PIN code. Our team calls you, understands your business and shows the software on a screen share or at your shop.'],
  ['Does it generate e-invoices and e-way bills?', 'Yes. Both can be generated from the invoice screen in editions that include the e-invoicing module.'],
  ['Can I move my data from another software?', 'Item, party and opening balance data can be imported from Excel. For other software, share a sample with us and we will tell you what can be moved.'],
  ['Is my data safe?', 'Your data stays with you, protected by user logins and rights. Scheduled backups keep a copy safe if a computer fails.'],
  ['What support do I get?', 'Every plan includes onboarding help and support by email or phone depending on the plan. Training for your staff is part of setup.'],
];

export const nav = [
  { label: 'Products', children: products.map((p) => ({ label: p.name, to: `/products/${p.slug}`, text: p.short })) },
  { label: 'Industries', children: industries.map((i) => ({ label: i.name, to: `/industries/${i.slug}`, text: i.text })) },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Partners', to: '/partner' },
  { label: 'Blog', to: '/blog' },
  { label: 'Support', to: '/support' },
  { label: 'About', to: '/about' },
];
