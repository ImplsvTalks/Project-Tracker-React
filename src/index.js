#!/usr/bin/env node

const args = process.argv.slice(2);

function printHelp() {
  console.log(`Usage:
  node src/index.js [command]

Commands:
  greet       Print a simple agent greeting
  info        Show basic agent info
  help        Show this message
`);
}

function runCommand(command) {
  switch (command) {
    case 'greet':
      console.log('Hello from your new agent!');
      break;
    case 'info':
      console.log('Agent scaffold created in start/.');
      break;
    case 'help':
    default:
      printHelp();
      break;
  }
}

if (args.length === 0) {
  printHelp();
} else {
  runCommand(args[0]);
}
