# LeadDesk Mini

LeadDesk Mini is a production-deployed lead-capture and administration system built for **NorthPeak Digital**, a fictional digital agency. It provides a polished public website where prospective customers can submit project enquiries and a protected admin workspace where an authorised administrator can review, search, and update those leads.

---

## Overview

The project was created as a Digital Heroes full-stack development task. It demonstrates an end-to-end workflow covering:

- Public lead capture
- Client-side and server-side validation
- Secure database persistence
- Protected administrator authentication
- Responsive lead management
- Persistent workflow status updates
- Row Level Security

---

## Production Deployment

The interface uses a navy-and-silver visual system across the public website, login page, loading state, and administration dashboard.

### Live Demo

- **Public website:** [leaddesk-mini-zeta-nine.vercel.app](https://leaddesk-mini-zeta-nine.vercel.app)
- **Admin login:** [leaddesk-mini-zeta-nine.vercel.app/admin/login](https://leaddesk-mini-zeta-nine.vercel.app/admin/login)

### Demo Credentials

> **Important:** These credentials must belong to a dedicated disposable demo account. Do not use a personal email address or reuse a personal password.

```text
Email: reviewer@leaddesk-demo.com
Password: Leaddesk-mini@2026.
```

The production database contains fictional customer enquiries created only for demonstration and evaluation.

---

## Features

### Public Website

- Responsive digital-agency landing page
- Clear service and workflow information
- Accessible lead-enquiry form
- Name, email, budget, and business-description fields
- Client-side validation with field-specific feedback
- Server-side validation before database insertion
- Submission loading, success, and error states
- Visible Admin Portal navigation
- Mobile, tablet, and desktop layouts

### Admin Authentication

- Dedicated administrator login
- Supabase email-and-password authentication
- Public account registration disabled
- Protected `/admin` route
- Persistent authenticated sessions
- Generic credential errors that do not reveal whether an account exists
- Secure logout and redirect behaviour
- Unauthenticated users redirected to `/admin/login`

### Lead Management

- Server-rendered lead retrieval
- Newest-first ordering
- Summary cards for total, new, contacted, and closed leads
- Search by customer name, email, message, budget, or status
- Responsive desktop table
- Responsive mobile lead cards
- Status workflow: `new`, `contacted`, and `closed`
- Optimistic status updates
- Automatic rollback when an update fails
- Status persistence after refresh
- Empty, loading, error, and no-search-result states

---

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 App Router |
| Language | TypeScript |
| UI | React 19 |
| Styling | Tailwind CSS 4 |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Security | PostgreSQL Row Level Security |
| Validation | Zod |
| Form management | React Hook Form |
| Deployment | Vercel |
| Version control | Git and GitHub |

---

## Architecture

```mermaid
flowchart LR
    A[Public visitor] --> B[Next.js public website]
    B --> C[Lead enquiry form]
    C --> D[POST /api/leads]
    D --> E[Zod server validation]
    E --> F[(Supabase PostgreSQL)]

    G[Administrator] --> H[/admin/login]
    H --> I[Supabase Auth]
    I --> J[Protected /admin route]
    J --> F
    J --> K[PATCH /api/admin/leads/:id/status]
    K --> L[Authentication and validation]
    L --> F
```

### Request Flow

1. A visitor submits the public enquiry form.
2. The browser validates the form for immediate feedback.
3. The form sends a JSON request to `POST /api/leads`.
4. The API validates the request again using Zod.
5. Supabase inserts the lead with the default `new` status.
6. An authenticated administrator opens `/admin`.
7. The server verifies the Supabase session and retrieves lead records.
8. Status changes are sent to the protected `PATCH` endpoint.
9. The database constraint and RLS policy limit the permitted update.

---

## Data Model

The main application table is `public.leads`.

| Column | Purpose |
| --- | --- |
| `id` | UUID primary key |
| `name` | Customer name |
| `email` | Customer email |
| `budget_range` | Selected project-budget range |
| `message` | Description of the customer’s business or project |
| `status` | Lead workflow status |
| `created_at` | Lead creation timestamp |
| `updated_at` | Last update timestamp |

### Allowed Status Values

- `new`
- `contacted`
- `closed`

The database constrains status values so unsupported workflow states cannot be stored.

The schema migration is located at:

```text
supabase/migrations/0001_create_leads_table.sql
```

---

## API Contract

### Create a Lead

```http
POST /api/leads
Content-Type: application/json
```

#### Example Request

```json
{
  "name": "Emma Carter",
  "email": "emma.carter@example.com",
  "budgetRange": "$5,000–$10,000",
  "message": "I run a small consulting firm and need a modern website that explains our services and generates qualified enquiries."
}
```

#### Possible Outcomes

- Successful lead creation
- Validation error for invalid input
- Server or database error with a safe public message

The server controls the initial status rather than trusting a status supplied by the browser.

### Update Lead Status

```http
PATCH /api/admin/leads/:id/status
Content-Type: application/json
```

#### Example Request

```json
{
  "status": "contacted"
}
```

#### Endpoint Behaviour

The endpoint:

- Requires an authenticated Supabase user
- Validates the lead identifier and request body
- Accepts only supported status values
- Returns the verified updated lead record
- Rejects unauthenticated or malformed requests

Lead records are retrieved directly on the protected server-rendered admin page rather than through a public read endpoint.

---

## Authentication Approach

LeadDesk Mini uses Supabase email-and-password authentication.

- Public signup is disabled.
- Anonymous authentication is disabled.
- The administrator is created manually in Supabase.
- The login form uses `signInWithPassword`.
- The protected admin page verifies authentication on the server.
- Next.js Proxy refreshes and forwards Supabase session cookies.
- The status-update API independently verifies the authenticated user.
- Logout removes the session and redirects to the login page.

Authentication is checked both at the route level and inside protected server operations. A hidden navigation link alone would not provide security, so access control is enforced independently of the interface.

---

## Security and RLS

PostgreSQL Row Level Security is enabled for `public.leads`.

### Access Model

- Public visitors may insert valid lead fields.
- New leads receive the controlled default status.
- Authenticated administrators may read leads.
- Authenticated administrators may update the status field.
- Public users cannot read the lead database.
- Public users cannot update lead records.
- Delete access is not exposed through the application.
- A Supabase `service_role` key is not used in the browser or application code.

This project uses a shared business workspace: authorised administrators see the same business leads. It does not implement separate per-admin ownership.

Sensitive values are stored in environment variables and are excluded from Git.

---

## Validation

Validation is implemented at multiple boundaries.

### Client-Side Validation

The public form validates input before submission so users receive immediate, field-specific feedback.

### Server-Side Validation

The lead API validates the request again because browser validation can be bypassed.

### Database Validation

PostgreSQL constraints protect the stored data, including the allowed status values.

### Response Validation

Admin lead records and status-update responses are validated before the interface trusts and displays them.

This layered approach prevents the application from depending on only one validation boundary.

---

## Local Setup

### Prerequisites

- Node.js
- npm
- Git
- A Supabase project

### 1. Clone the Repository

```bash
git clone https://github.com/offparthaaa89/leaddesk-mini.git
cd leaddesk-mini
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Supabase

Create a Supabase project and run the migration found at:

```text
supabase/migrations/0001_create_leads_table.sql
```

Create a dedicated administrator under:

```text
Supabase Dashboard
→ Authentication
→ Users
→ Add user
```

Keep public signup disabled.

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.example .env.local
```

Add:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

#### Never Commit

- `.env.local`
- A Supabase secret or `service_role` key
- The database password
- A personal or reused administrator password

### 5. Run the Application Locally

Start the development server:

```bash
npm run dev
```

Open:

- **Public website:** [http://localhost:3000](http://localhost:3000)
- **Admin login:** [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- **Admin dashboard:** [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Testing

### Automated Checks

```bash
npm run lint
npm run build
```

Both commands were run successfully before deployment.

### Manual Verification

The following flows were manually tested locally and in production:

- Valid public lead submission
- Required-field and invalid-input feedback
- Network-error handling
- Lead persistence in Supabase
- Correct administrator login
- Incorrect-login generic error
- Session persistence after refresh
- Unauthenticated `/admin` redirect
- Dashboard record loading
- Search and no-result behaviour
- Status changes across all three workflow states
- Immediate summary-count updates
- Status persistence after refresh
- Failed status-update rollback
- Logout and post-logout route protection
- Incognito access protection
- Keyboard focus visibility
- Responsive layouts at mobile, tablet, and desktop widths
- Horizontal-overflow and browser-console checks

---

## Deployment

The application is deployed on Vercel from the GitHub repository.

### Production Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
```

### Supabase Auth URL Configuration

**Site URL:**

```text
https://leaddesk-mini-zeta-nine.vercel.app
```

**Redirect URLs:**

```text
http://localhost:3000/**
https://leaddesk-mini-zeta-nine.vercel.app/**
```

Future pushes to the connected production branch can trigger new Vercel deployments.

---

## Design Decisions

### 1. Next.js and Supabase Were Selected for the Complete Workflow

Next.js provides the public interface, server-rendered protected page, API route handlers, routing, and deployment workflow in one TypeScript application. Supabase provides PostgreSQL, authentication, and Row Level Security without requiring a separate custom authentication server. This combination kept the project focused while still demonstrating real full-stack boundaries.

### 2. Validation Exists on the Client, Server, and Database

Client validation improves usability, but it cannot be treated as a security boundary because requests can be sent without the interface. The server therefore validates every API request again, while database constraints provide a final integrity layer.

### 3. Public Administrator Signup Is Disabled

Lead records contain customer contact information, so allowing unrestricted account registration would let unknown users become authenticated and potentially access protected business data. Administrators are created manually instead.

### 4. Lead Statuses Are Database Constrained

The workflow supports only `new`, `contacted`, and `closed`. Enforcing those values in PostgreSQL prevents invalid states from being introduced by a faulty client or malformed request.

### 5. RLS Protects Lead Records Even When the Database Is Called Directly

Interface-level protection is not sufficient. Row Level Security applies authorization at the database layer so public users cannot read or update existing leads.

### 6. The Desktop Table Becomes Cards on Smaller Screens

A six-column table is useful for scanning records on a wide screen but becomes difficult to read and operate on mobile devices. Responsive cards preserve the same information and controls without forcing horizontal scrolling.

### 7. Status Updates Use Optimistic Feedback with Rollback

The interface reflects a selected status immediately for responsiveness. If the server rejects the request or the network fails, the control restores the previous confirmed value and explains the failure.

---

## Assumptions

- NorthPeak Digital is a fictional business.
- The application has one shared business lead workspace.
- Administrators are created manually in Supabase.
- All production demonstration leads contain fictional information.
- The task requires three workflow statuses only.
- Public visitors can submit enquiries but cannot read stored enquiries.
- Email notifications and external CRM integrations are outside the current scope.

---

## Known Limitations

- No role hierarchy beyond authenticated and unauthenticated access
- No per-administrator lead ownership
- No lead deletion or editing interface
- No pagination for very large lead volumes
- No advanced filtering or sorting controls
- No automated email notifications
- No password-recovery workflow for the fictional demo email
- No audit history for status changes
- No automated unit, integration, or end-to-end test suite
- A publicly shared demo account can be misused and should be rotated or removed after evaluation

---

## Future Improvements

- Add role-based access control
- Add an immutable status-change audit log
- Add pagination and server-side filtering
- Add lead notes and assignment
- Add email notifications
- Add CSV export
- Add rate limiting and abuse protection to the public form
- Add CAPTCHA or bot-detection controls
- Add automated unit, integration, and end-to-end tests
- Add a secure password-recovery process
- Add analytics for lead sources and conversion stages
- Add custom domains and structured monitoring

---

## AI Usage

I used ChatGPT as a development assistant during planning, implementation review, debugging, UI refinement, testing preparation, and README drafting. It helped me compare implementation approaches, understand errors, and identify security and usability checks. I personally reviewed the generated suggestions, chose the project structure and design direction, implemented and adjusted the code, configured Supabase and Vercel, tested the complete workflow, and verified the final behaviour before submission.

---

## Digital Heroes Task Credit

This project was created as part of a full-stack development task provided by Digital Heroes. The implementation, design decisions, testing, deployment, and final project presentation were completed specifically for the task.
