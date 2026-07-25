const API_URL = "http://localhost:3000/api/leads";

const validLead = {
  name: "API Test Lead",
  email: `api-test-${Date.now()}@example.com`,
  budgetRange: "$1,000–$3,000",
  message:
    "This is a fictional enquiry created to verify the LeadDesk Mini API.",
};

const tests = [
  {
    name: "VALID SUBMISSION",
    expectedStatus: 201,
    expectedSuccess: true,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(validLead),
  },
  {
    name: "INVALID EMAIL",
    expectedStatus: 400,
    expectedSuccess: false,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...validLead,
      email: "invalid-email",
    }),
  },
  {
    name: "MISSING NAME",
    expectedStatus: 400,
    expectedSuccess: false,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: "missing-name@example.com",
      budgetRange: "Under $1,000",
      message:
        "This submission should be rejected because the name is missing.",
    }),
  },
  {
    name: "INVALID BUDGET",
    expectedStatus: 400,
    expectedSuccess: false,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...validLead,
      email: `invalid-budget-${Date.now()}@example.com`,
      budgetRange: "Unlimited",
    }),
  },
  {
    name: "EMPTY MESSAGE",
    expectedStatus: 400,
    expectedSuccess: false,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...validLead,
      email: `empty-message-${Date.now()}@example.com`,
      message: "",
    }),
  },
  {
    name: "UNEXPECTED STATUS FIELD",
    expectedStatus: 400,
    expectedSuccess: false,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...validLead,
      email: `unexpected-field-${Date.now()}@example.com`,
      status: "closed",
    }),
  },
  {
    name: "MALFORMED JSON",
    expectedStatus: 400,
    expectedSuccess: false,
    headers: {
      "Content-Type": "application/json",
    },
    body: '{"name":',
  },
  {
    name: "NON-JSON REQUEST",
    expectedStatus: 415,
    expectedSuccess: false,
    headers: {
      "Content-Type": "text/plain",
    },
    body: "This is not JSON.",
  },
];

let failedTests = 0;

for (const test of tests) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: test.headers,
      body: test.body,
    });

    const responseBody = await response.json();

    const passed =
      response.status === test.expectedStatus &&
      responseBody.success === test.expectedSuccess;

    if (passed) {
      console.log(
        `PASS - ${test.name}: HTTP ${response.status}`,
      );
    } else {
      failedTests += 1;

      console.log(
        `FAIL - ${test.name}: expected HTTP ${test.expectedStatus} ` +
          `with success=${test.expectedSuccess}, received HTTP ` +
          `${response.status} with success=${responseBody.success}`,
      );

      console.log(responseBody);
    }
  } catch (error) {
    failedTests += 1;

    console.log(
      `FAIL - ${test.name}:`,
      error instanceof Error ? error.message : error,
    );
  }
}

if (failedTests > 0) {
  console.error(`\n${failedTests} API test(s) failed.`);
  process.exitCode = 1;
} else {
  console.log("\nAll API tests passed.");
}