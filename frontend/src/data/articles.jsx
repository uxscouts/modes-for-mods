const categories = ['Technology', 'Science', 'Environment', 'Business', 'Health', 'Culture'];
const authors = ['Elena Rostova', 'Marcus Vance', 'Dr. Aris Thorne', 'Maya Lin', 'Julian Mercer', 'Sofia Reyes'];
const headlines = [
  'Quantum Computing Reaches New Stability Milestone',
  'Global Reforestation Efforts Exceed Annual Targets',
  'Deep Sea Expedition Discovers Biocomposite Coral',
  'Next-Gen Solid State Batteries Enter Mass Production',
  'Urban Vertical Farms Cut Water Usage by Ninety Percent',
  'Breakthrough Gene Therapy Reverses Rare Sight Loss',
  'Autonomous Cargo Ships Complete First Transoceanic Route',
  'Archaeologists Uncover Lost Trade Hub Using Lidar',
  'New Carbon Capture Catalyst Operates at Room Temperature',
  'AI Models Accurately Predict Regional Microclimates',
];

export const articles = Array.from({ length: 100 }, (_, index) => {
  const id = String(index + 1);
  const category = categories[index % categories.length];
  const author = authors[index % authors.length];
  const baseHeadline = headlines[index % headlines.length];
  const day = (index % 28) + 1;

  return {
    id,
    category,
    title: `${baseHeadline} (Report #${id})`,
    summary: `In-depth analysis of recent developments in ${category.toLowerCase()} as researchers and industry leaders announce major findings for Q4 2026.`,
    content: `Full coverage for Report #${id}. Researchers and analysts working in the ${category.toLowerCase()} sector have published new findings today that signal a major shift in how experts approach long-standing industry challenges.

According to ${author}, early trials and field telemetry confirm that scalable deployment is already underway. Stakeholders across public and private sectors are closely monitoring the rollout over the coming months.

Further updates and peer-reviewed datasets are expected to be released at next month's international symposium.`,
    author,
    date: `November ${day}, 2026`,
    // Uses picsum with a unique seed so every article gets a consistent, distinct image
    image: `https://picsum.photos{id}/800/450`,
  };
});
