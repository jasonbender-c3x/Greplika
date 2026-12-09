export type ApprovalRisk = "read" | "write" | "destructive" | "billing";

export interface WorkflowAction {
  id: string;
  tool: string;
  risk: ApprovalRisk;
}

export interface WorkflowPlan {
  name: string;
  actions: WorkflowAction[];
}

export function normalizeWorkflowPlan(plan: WorkflowPlan): WorkflowPlan {
  return {
    ...plan,
    actions: [...plan.actions].sort((a, b) => a.id.localeCompare(b.id)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("Greplika control plane");
}
