const fs = require('fs');
const path = require('path');
const { runSimulation } = require('./parser');

function main() {
  const args = process.argv.slice(2);
  let input;

  if (args.length > 0) {
    // Read from file if path is provided
    const filePath = path.resolve(args[0]);
    if (!fs.existsSync(filePath)) {
      console.error(`File not found: ${filePath}`);
      process.exit(1);
    }
    input = fs.readFileSync(filePath, 'utf-8');
  } else if (!process.stdin.isTTY) {
    // Read from stdin
    input = fs.readFileSync('/dev/stdin', 'utf-8');
  } else {
    console.error('Usage: node src/index.js <input-file>');
    console.error('       echo "<input>" | node src/index.js');
    process.exit(1);
  }

  try {
    const results = runSimulation(input);
    console.log(results.join('\n'));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();
