const concurrently = require("concurrently");
const { exec } = require("child_process");
const path = require("path");

// Fix for "spawn cmd.exe ENOENT" on Windows
if (process.platform === "win32") {
  const system32 = path.join(
    process.env.SystemRoot || "C:\\Windows",
    "System32"
  );
  if (!process.env.PATH.includes(system32)) {
    process.env.PATH = `${process.env.PATH}${path.delimiter}${system32}`;
  }
}

const ports = [5003, 5004, 5002, 5001];

function cleanPorts() {
  return new Promise((resolve) => {
    console.log("🧹 Cleaning up ports...");
    const command = `powershell -Command "$ports = ${ports.join(
      ","
    )}; foreach ($port in $ports) { $connection = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue; if ($connection) { Stop-Process -Id $connection.OwningProcess -Force -ErrorAction SilentlyContinue; Write-Host 'Killed process on port' $port } }"`;

    exec(command, (error, stdout, stderr) => {
      if (stdout.trim()) console.log(stdout.trim());
      // Small pause to let OS release ports
      setTimeout(resolve, 1000);
    });
  });
}

function openSwaggerDocs() {
  console.log("📄 Opening Swagger documentation...");
  const urls = [
    "http://localhost:5003/api-docs",
    "http://localhost:5004/api-docs",
    "http://localhost:5002/api-docs",
    "http://localhost:5001/api-docs",
  ];

  // Open with a slight delay to ensure services are up
  setTimeout(async () => {
    for (const url of urls) {
      // Use 'start' for Windows
      exec(`start ${url}`);
      // Add small delay between opens to prevent browser ignoring commands
      await new Promise((r) => setTimeout(r, 1000));
    }
  }, 20000); // Increased delay to 20s
}

async function start() {
  await cleanPorts();

  console.log("🚀 Starting services...");

  const { result } = concurrently(
    [
      {
        command: "npm run dev",
        name: "AuditLogs",
        cwd: "AuditLogsMicroService",
        prefixColor: "blue",
      },
      {
        command: "npm run dev",
        name: "Notifications",
        cwd: "NotificationsMicroService",
        prefixColor: "magenta",
      },
      {
        command: "npm run dev",
        name: "Tickets",
        cwd: "TicketsMicroService",
        prefixColor: "yellow",
      },
      {
        command: "npm run dev",
        name: "Users",
        cwd: "UsersMicroService",
        prefixColor: "green",
      },
    ],
    {
      prefix: "name",
      killOthersOn: ["failure"], // Fixed deprecation: killOthers -> killOthersOn
      restartTries: 3,
    }
  );

  // Open docs after start initiated
  openSwaggerDocs();

  result.then(
    () => console.log("All services stopped"),
    (err) => console.error("Error in services:", err)
  );
}

start();
