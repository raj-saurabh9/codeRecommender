import { generatePlan } from "./planner";
import { loadEnvSecrets, loadJsonSecrets } from "./secretManager";

const args = process.argv.slice(2);

if (args[0] === "plan") {
  const task = args[1] || "Default project task";
  console.log("📝 Generating plan for:", task);

  const plan = generatePlan(task);
  console.log("\n=== PLAN OUTPUT ===\n");
  plan.forEach((step, i) => console.log(`${i + 1}. ${step}`));
} else if (args[0] === "secrets") {
  console.log("🔑 Loading secrets...");
  try {
    const envSecrets = loadEnvSecrets();
    const jsonSecrets = loadJsonSecrets();
    console.log("From .env:", envSecrets);
    console.log("From secrets.json:", jsonSecrets);
  } catch (err) {
    console.error("Error:", err);
  }
} else {
  console.log("Usage:");
  console.log("  npm start plan \"Your Task\"   → generate plan");
  console.log("  npm start secrets             → load secrets");
}
