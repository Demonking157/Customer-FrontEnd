import fs from "node:fs";

function readJson(path) {
  return JSON.parse(fs.readFileSync(path, "utf8"));
}

function readText(path) {
  return fs.readFileSync(path, "utf8");
}

const context = {
  sourceRepository: "Demonking157/Customer-FrontEnd",
  targetRepository: "Demonking157/Customer-Backend",

  deterministicAnalysis: readJson(
    "impact-report.json"
  ),

  frontendContract: readJson(
    "contracts/submission.schema.json"
  ),

  backendContract: readJson(
    "../backend/contracts/submission.schema.json"
  ),

  frontendApiClient: readText(
    "src/api.js"
  ),

  backendApi: readText(
    "../backend/src/app.js"
  ),

  databaseSchema: readText(
    "../backend/db/schema.sql"
  )
};

fs.writeFileSync(
  "impact-context.json",
  JSON.stringify(context, null, 2)
);

console.log("AI impact context created successfully.");
console.log(
  JSON.stringify(context, null, 2)
);