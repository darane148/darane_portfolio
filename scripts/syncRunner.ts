import { runInstagramScraper } from '../backend/scraper/instagramScraper';

async function main() {
  console.log('====================================================');
  console.log('PORTFOLIO CONTENT AUTOMATION SYNC RUNNER');
  console.log('====================================================');

  const result = await runInstagramScraper();
  console.log('Sync Runner Result:', result);

  if (result.success) {
    console.log(`[SUCCESS] Database updated with ${result.count} items.`);
    process.exit(0);
  } else {
    console.error(`[WARNING] Scraper completed with message: ${result.message}`);
    process.exit(0);
  }
}

main();
