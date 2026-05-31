export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // HTML string or raw paragraphs for now
  date: string;
  author: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ultimate-guide-cbam-2026',
    title: 'The Ultimate Guide to the 2026 CBAM Phase-in',
    excerpt: 'Everything enterprise compliance officers need to know about the final phase of the EU Carbon Border Adjustment Mechanism.',
    date: '2026-05-15',
    author: 'Meridian Policy Team',
    content: `
      <h2>The 2026 Shift</h2>
      <p>Starting in 2026, the transitional phase of CBAM ends. Importers are now financially liable for the embedded carbon emissions of their imported goods. This means moving from simple reporting to actual financial surrender of CBAM certificates.</p>
      <h2>What changes?</h2>
      <p>During the transition period (2023-2025), importers only had to report emissions. Now, you must purchase certificates at a price equivalent to the EU ETS (Emissions Trading System) weekly average.</p>
      <h2>How to Prepare</h2>
      <p>Ensure your supply chain data is verified by an accredited EU auditor. Default values are no longer permitted for complex goods.</p>
    `
  },
  {
    slug: 'direct-vs-indirect-emissions',
    title: 'How to Calculate Direct vs Indirect Emissions for EU Imports',
    excerpt: 'A technical breakdown of emission scopes and how they impact your total reportable CBAM liability.',
    date: '2026-05-20',
    author: 'Meridian Policy Team',
    content: `
      <h2>Direct Emissions</h2>
      <p>Direct emissions occur during the production process of the goods. For example, the combustion of fossil fuels in a steel furnace.</p>
      <h2>Indirect Emissions</h2>
      <p>Indirect emissions refer to the emissions from the generation of electricity consumed during the production processes. For sectors like Aluminium, indirect emissions often make up the bulk of the liability.</p>
      <h2>The Formula</h2>
      <p>Total Liability = (Direct + Indirect) × Volume × EUA Price × Phase-in Multiplier.</p>
    `
  },
  {
    slug: 'cbam-sector-taxonomies',
    title: 'CBAM Sector Taxonomies Explained',
    excerpt: 'Mapping your CN Codes to the correct CBAM emission factors to prevent audit failures.',
    date: '2026-05-28',
    author: 'CBAM.io Policy Team',
    content: `
      <h2>What are CN Codes?</h2>
      <p>The Combined Nomenclature (CN) is the EU's coding system for classifying traded goods. CBAM applies to specific high-carbon sectors: Iron, Steel, Cement, Aluminium, Fertilizers, Electricity, and Hydrogen.</p>
      <h2>Taxonomy Mapping</h2>
      <p>Every imported good must be mapped to its exact 8-digit CN code. Misclassification can lead to severe financial penalties under the new 2026 mandate.</p>
      <h2>Using Our Calculator</h2>
      <p>You can use the CBAM.io liability engine to instantly look up your CN code and find the official default emission factors for 2026.</p>
    `
  }
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(post => post.slug === slug);
}
