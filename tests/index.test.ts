import assert from "node:assert/strict";
import test from "node:test";
import { normalizeWorkflowPlan } from "../src/index.js";

test("normalizes workflow action order without changing risk metadata", () => {
  const plan = normalizeWorkflowPlan({
    name: "bootstrap",
    actions: [
      { id: "02-deploy", tool: "cloud.run", risk: "billing" },
      { id: "01-inspect", tool: "filesystem.read", risk: "read" },
    ],
  });

  assert.deepEqual(plan.actions.map((action) => action.id), ["01-inspect", "02-deploy"]);
  assert.equal(plan.actions[1].risk, "billing");
});
