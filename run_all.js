const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 1. List the specific folders where you put your code
const stageFolders = ['Stage1', 'Stage2', 'Stage3'];

let passCount = 0;
let failCount = 0;

console.log(`🚀 Starting tests across ${stageFolders.length} folders...\n`);

stageFolders.forEach(folderName => {
  // Construct the full path to the folder (e.g., "C:/Projects/JS/Stage1")
  const folderPath = path.join(__dirname, folderName);

  // Check if the folder actually exists
  if (!fs.existsSync(folderPath)) {
    console.log(`⚠️  Skipping '${folderName}' (Folder not found)`);
    return;
  }

  // Get all .js files inside this specific folder
  const files = fs.readdirSync(folderPath)
    .filter(file => file.endsWith('.js'))
    .sort(); // Sort alphabetically (S1_IF_01 before S1_IF_02)

  if (files.length > 0) {
    console.log(`\n📂 --- Checking ${folderName} ---`);
    
    files.forEach(file => {
      // We need the full path to run it (e.g., "Stage1/S1_VAR_01.js")
      const fullFilePath = path.join(folderPath, file);
      
      console.log(`   ▶️  Running: ${file}`);

      try {
        // Run the file using its full path
        execSync(`node "${fullFilePath}"`, { stdio: 'inherit' });
        console.log(`   ✅ PASS\n`);
        passCount++;
      } catch (error) {
        console.log(`   ❌ FAIL (Crashed)\n`);
        failCount++;
      }
    });
  } else {
    console.log(`ℹ️  No files found in ${folderName}`);
  }
});

// Final Summary
console.log(`========================================`);
console.log(`SUMMARY: ${passCount} Passed, ${failCount} Failed.`);
console.log(`========================================`);