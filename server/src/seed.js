// Starter blog posts, inserted once when the posts table is empty.
// Edit or delete them from the admin panel.
export const seedPosts = [
  {
    slug: 'gst-billing-software-checklist',
    title: 'What to check before you choose GST billing software',
    category: 'GST',
    excerpt:
      'A practical checklist for shop owners and distributors: invoicing speed, return-ready reports, e-invoicing, backups and support.',
    body: `Choosing billing software is a decision you live with every working day, so it is worth testing it against your own counter, not a brochure.

## Start with the invoice
Time how long it takes to make a ten-item bill using only the keyboard. Check that HSN codes, tax rates and round-off are filled in for you, and that you can print on the paper size you already use.

## Check the returns side
Your sales and purchase registers should match what you file. Look for GSTR-ready summaries, a list of mismatched or missing GSTINs, and e-invoice and e-way bill generation from inside the bill screen.

## Ask about your data
Find out where the data sits, how backups run, and how you get everything out if you ever leave. Software that makes export easy is usually software that is confident you will stay.

## Do not skip support
Call the support number before you buy. The answer you get on a normal afternoon tells you more than any feature list.`,
  },
  {
    slug: 'pharmacy-expiry-management',
    title: 'Cutting expiry losses in a medical store',
    category: 'Pharmacy',
    excerpt:
      'Batch-wise stock, near-expiry alerts and timely supplier returns can recover money most pharmacies write off every year.',
    body: `Expired stock is one of the quietest losses in a pharmacy. It rarely shows up as a single big number, which is why it is easy to ignore.

## Track every batch
Billing should always pick the batch that expires first. If staff choose batches by hand, older strips stay on the shelf until they are worthless.

## Get the warning early
A near-expiry report at 90, 60 and 30 days gives you time to act: move the item to the front, bill it first, or send it back.

## Use supplier return windows
Most distributors accept returns within a fixed window. A monthly expiry and breakage claim, raised from the software with batch details, turns dead stock back into credit.

## Reorder from sales, not memory
Reorder levels based on actual movement stop you from buying slow items in bulk in the first place.`,
  },
  {
    slug: 'inventory-mistakes-small-business',
    title: 'Five inventory mistakes that tie up your cash',
    category: 'Inventory',
    excerpt:
      'Overstocking, no reorder levels, ignored dead stock and other habits that lock working capital in the godown.',
    body: `Stock is cash sitting on a shelf. The businesses that grow steadily are usually the ones that know exactly what is on that shelf.

## Buying without reorder levels
Set a minimum and maximum for every fast-moving item. Purchase suggestions then come from numbers, not from a salesman's scheme.

## Counting once a year
A full count at year end finds problems months too late. Count a few racks every week and correct differences while people still remember what happened.

## Ignoring dead stock
Run a non-moving items report every month. Discount it, bundle it or return it, but decide.

## One price for every customer
Party-wise rates and scheme tracking protect your margin when different customers buy on different terms.

## Keeping stock and accounts apart
When billing, stock and ledgers live in one system, a sale updates all three. That is where the time saving really comes from.`,
  },
];

// Contact details shown on the site. Editable in Admin > Settings.
export const seedSettings = {
  phone: '+91 73108 80215',
  email: 'info@infrobyte.com',
  support_email: 'info@infrobyte.com',
  address: 'Bareilly, Uttar Pradesh, India 243122',
  hours: 'Mon to Sat, 10:00 am to 7:00 pm',
  whatsapp: '',
  logo: '',
};

// Placeholders, clearly labelled as samples. Replace them from the admin panel.
export const seedVideos = [
  { title: 'Sample: product overview video', url: '', section: 'intro', sort_order: 1 },
  { title: 'Sample: how to make a GST invoice', url: '', section: 'latest', sort_order: 1 },
  { title: 'Sample: stock and expiry reports', url: '', section: 'latest', sort_order: 2 },
  { title: 'Sample: customer story video', url: '', section: 'customer', sort_order: 1 },
  { title: 'Sample: customer story video', url: '', section: 'customer', sort_order: 2 },
];

export const seedPartners = ['Sample Partner 1', 'Sample Partner 2', 'Sample Partner 3', 'Sample Partner 4', 'Sample Partner 5'].map(
  (name, i) => ({ name, sort_order: i + 1 })
);

export const seedTestimonials = [
  { name: 'Sample customer name', firm: 'Sample Medical Store', city: 'City', quote: 'Sample testimonial. Replace this with the real words of one of your customers from the admin panel.' },
  { name: 'Sample customer name', firm: 'Sample Distributors', city: 'City', quote: 'Sample testimonial. Add what a real customer said about billing, stock or support here.' },
  { name: 'Sample customer name', firm: 'Sample Supermarket', city: 'City', quote: 'Sample testimonial. Edit or delete this card in Admin > Testimonials.' },
];
