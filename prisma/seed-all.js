// prisma/seed-all.js

const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);
 
async function runAllSeeders() {

  try {

    console.log('🚀 Running main seed (equipment categories)...');

    await execPromise('node prisma/seed.js');

    console.log('\n🚀 Running service categories seed...');

    await execPromise('node prisma/seed-services.js');

    console.log('\n✅ All seeders completed successfully!');

  } catch (error) {

    console.error('❌ Seeding failed:', error);

    process.exit(1);

  }

}
 
runAllSeeders();
 