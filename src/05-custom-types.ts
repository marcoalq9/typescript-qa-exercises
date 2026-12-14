type TestStatus = "Pass" | "Fail" | "Blocked";

interface TestExecution {
  id: string;
  title: string;
  status: TestStatus;
}

const executions: TestExecution[] = [
  { id: "TE-001", title: "Login with standard_user", status: "Pass" },
  { id: "TE-002", title: "Login with locked_out_user", status: "Pass" },
  { id: "TE-003", title: "Sort products by price (high to low)", status: "Fail" },
];

let passed = 0;
let failed = 0;
let blocked = 0;

for (const execution of executions) {
  console.log(`${execution.id} | ${execution.title} | ${execution.status}`);

  if (execution.status === "Pass") {
    passed++;
  } else if (execution.status === "Fail") {
    failed++;
  } else {
    blocked++;
  }
}

console.log(`Passed: ${passed} | Failed: ${failed} | Blocked: ${blocked}`);