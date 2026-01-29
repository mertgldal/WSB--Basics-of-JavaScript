function runCommand(cmd) {
  switch (cmd) {
    case "start": return "System starting...";
    case "stop": return "System stopped.";
    case "status": return "System ready.";
    default: return "Unknown command.";
  }
}

console.log(runCommand("start"));