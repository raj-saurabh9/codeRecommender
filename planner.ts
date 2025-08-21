export function generatePlan(task: string): string[] {
  // Very basic mock "planning layer"
  if (task.toLowerCase().includes("api")) {
    return [
      "Set up Node.js + Express project",
      "Define API endpoints",
      "Add request validation",
      "Integrate database",
      "Write tests",
      "Deploy to cloud"
    ];
  } else if (task.toLowerCase().includes("frontend")) {
    return [
      "Initialize React project",
      "Set up routing",
      "Create UI components",
      "Connect to backend APIs",
      "Add state management",
      "Deploy app"
    ];
  }
  return [
    `Understand the task: ${task}`,
    "Break down into smaller steps",
    "Assign priorities",
    "Execute step by step"
  ];
}
