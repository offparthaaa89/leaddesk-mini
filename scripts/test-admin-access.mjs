import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Supabase environment variables are missing.");
}

if (!adminEmail || !adminPassword) {
  throw new Error("Temporary admin credentials are missing.");
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

// Test required name protection while still logged out.
const missingNameResult = await supabase.from("leads").insert({
  email: `missing-name-${Date.now()}@example.com`,
  budget_range: "Under $1,000",
  message: "This fictional submission should fail because its name is missing.",
});

console.log(
  "1. MISSING NAME REJECTED:",
  missingNameResult.error
    ? `PASS - ${missingNameResult.error.message}`
    : "FAIL - a lead without a name was accepted",
);

// Sign in with the dedicated admin account.
const loginResult = await supabase.auth.signInWithPassword({
  email: adminEmail,
  password: adminPassword,
});

console.log(
  "2. ADMIN LOGIN:",
  loginResult.error ? `FAIL - ${loginResult.error.message}` : "PASS",
);

if (loginResult.error) {
  process.exit(1);
}

// Read the newest lead.
const readResult = await supabase
  .from("leads")
  .select("id, name, email, status, created_at")
  .order("created_at", { ascending: false })
  .limit(1);

const selectedLead = readResult.data?.[0];

console.log(
  "3. AUTHENTICATED READ:",
  readResult.error
    ? `FAIL - ${readResult.error.message}`
    : selectedLead
      ? `PASS - found ${selectedLead.name}`
      : "FAIL - no lead was returned",
);

if (!selectedLead) {
  process.exit(1);
}

const nextStatus =
  selectedLead.status === "new" ? "contacted" : "new";

// Update only the status.
const updateResult = await supabase
  .from("leads")
  .update({ status: nextStatus })
  .eq("id", selectedLead.id)
  .select("id, status")
  .single();

console.log(
  "4. AUTHENTICATED STATUS UPDATE:",
  updateResult.error
    ? `FAIL - ${updateResult.error.message}`
    : updateResult.data?.status === nextStatus
      ? `PASS - status changed to ${updateResult.data.status}`
      : "FAIL - unexpected status returned",
);

// Try an invalid status.
const invalidStatusResult = await supabase
  .from("leads")
  .update({ status: "invalid-status" })
  .eq("id", selectedLead.id);

console.log(
  "5. INVALID STATUS REJECTED:",
  invalidStatusResult.error
    ? `PASS - ${invalidStatusResult.error.message}`
    : "FAIL - invalid status was accepted",
);

// Fetch the record again to verify persistence.
const persistenceResult = await supabase
  .from("leads")
  .select("status")
  .eq("id", selectedLead.id)
  .single();

console.log(
  "6. STATUS PERSISTED:",
  persistenceResult.error
    ? `FAIL - ${persistenceResult.error.message}`
    : persistenceResult.data?.status === nextStatus
      ? `PASS - database still contains ${persistenceResult.data.status}`
      : `FAIL - database contains ${persistenceResult.data?.status}`,
);

await supabase.auth.signOut();