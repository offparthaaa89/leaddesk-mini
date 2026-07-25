🚀 LeadDesk Mini

A secure, production-ready lead capture and administration system

Public website:https://leaddesk-mini-zeta-nine.vercel.app

Admin login:https://leaddesk-mini-zeta-nine.vercel.app/admin/login

📑 Table of Contents

Overview

Live Demo

Admin Access

Features

Tech Stack

Architecture

Data Model

API Contract

Authentication

Security and RLS

Validation

Local Setup

Environment Variables

Running Locally

Testing

Deployment

Design Decisions

Assumptions

Known Limitations

Future Improvements

AI Usage

Digital Heroes Task Credit

🧭 Overview

LeadDesk Mini is a production-deployed lead-capture and administration system built for NorthPeak Digital, a fictional digital agency.

It provides:

A polished public website where prospective customers can submit project enquiries, and a protected admin workspace where an authorised administrator can review, search, and update those leads.

The project was created as a Digital Heroes full-stack development task and demonstrates an end-to-end workflow covering:

Area

What it demonstrates

Public experience

Responsive landing page and lead enquiry form

Validation

Client, server, database, and response validation

Persistence

Supabase PostgreSQL storage

Authentication

Protected administrator login

Security

Row Level Security and controlled access

Lead workflow

Search, status updates, rollback, and persistence

Deployment

Production deployment on Vercel

The interface uses a consistent navy-and-silver visual system across the public website, login page, loading state, and administration dashboard.

🌐 Live Demo

Public website

https://leaddesk-mini-zeta-nine.vercel.app

Admin login

https://leaddesk-mini-zeta-nine.vercel.app/admin/login

🔐 Admin Access

[!IMPORTANT]Use only a dedicated disposable demo account. Never use a personal email address or reuse a personal password.

Email: [ADD YOUR NEW DEMO ADMIN EMAIL]
Password: [ADD YOUR NEW DEMO ADMIN PASSWORD]

The production database contains fictional customer enquiries created only for demonstration and evaluation.

✨ Features

Public website

Responsive digital-agency landing page

Clear service and workflow information

Accessible lead-enquiry form

Name, email, budget, and business-description fields

Client-side validation with field-specific feedback

Server-side validation before database insertion

Submission loading, success, and error states

Visible Admin Portal navigation

Mobile, tablet, and desktop layouts

Admin authentication

Dedicated administrator login

Supabase email-and-password authentication

Public account registration disabled

Protected /admin route

Persistent authenticated sessions

Generic credential errors

Secure logout and redirect behavior

Automatic redirect for unauthenticated visitors

Lead management

Server-rendered lead retrieval

Newest-first ordering

Summary cards for all workflow stages

Search by name, email, message, budget, or status

Responsive desktop table

Responsive mobile lead cards

Status workflow: new, contacted, and closed

Optimistic status updates

Automatic rollback when an update fails

Status persistence after refresh

Empty, loading, error, and no-result states

🧰 Tech Stack

Category

Technology

Framework

Next.js 16 App Router

Language

TypeScript

UI

React 19

Styling

Tailwind CSS 4

Database

Supabase PostgreSQL

Authentication

Supabase Auth

Security

PostgreSQL Row Level Security

Validation

Zod

Form management

React Hook Form

Deployment

Vercel

Version control

Git and GitHub

🏗️ Architecture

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

Request flow

A visitor submits the public enquiry form.

The browser validates the form for immediate feedback.

The form sends a JSON request to POST /api/leads.

The API validates the request again using Zod.

Supabase inserts the lead with the default new status.

An authenticated administrator opens /admin.

The server verifies the Supabase session and retrieves lead records.

Status changes are sent to the protected PATCH endpoint.

Database constraints and RLS limit permitted operations.

🗃️ Data Model

The main application table is public.leads.

Column

Purpose

id

UUID primary key

name

Customer name

email

Customer email

budget_range

Selected project-budget range

message

Customer business or project description

status

Lead workflow status

created_at

Lead creation timestamp

updated_at

Last update timestamp

Allowed status values

new
contacted
closed

The database constrains status values so unsupported workflow states cannot be stored.

Migration file

supabase/migrations/0001_create_leads_table.sql

🔌 API Contract

Create a lead

POST /api/leads
Content-Type: application/json

Example request

{
  "name": "Emma Carter",
  "email": "emma.carter@example.com",
  "budgetRange": "$5,000–$10,000",
  "message": "I run a small consulting firm and need a modern website that explains our services and generates qualified enquiries."
}

Possible outcomes

Successful lead creation

Validation error for invalid input

Safe server or database error

The server controls the initial status instead of trusting a status supplied by the browser.

Update lead status

PATCH /api/admin/leads/:id/status
Content-Type: application/json

Example request

{
  "status": "contacted"
}

The endpoint:

Requires an authenticated Supabase user

Validates the lead identifier and request body

Accepts only supported status values

Returns the verified updated lead record

Rejects unauthenticated or malformed requests

Lead records are retrieved directly on the protected server-rendered admin page rather than through a public read endpoint.

🔑 Authentication Approach

LeadDesk Mini uses Supabase email-and-password authentication.

Public signup is disabled.

Anonymous authentication is disabled.

Administrators are created manually in Supabase.

The login form uses signInWithPassword.

The protected admin page verifies authentication on the server.

Next.js Proxy refreshes and forwards Supabase session cookies.

The status-update API independently verifies the authenticated user.

Logout removes the session and redirects to the login page.

A hidden navigation link does not provide security. Access control is enforced independently of the interface.

🛡️ Security and RLS

PostgreSQL Row Level Security is enabled for public.leads.

Role

Allowed actions

Public visitor

Insert valid lead fields

Public visitor

Cannot read existing leads

Public visitor

Cannot update existing leads

Authenticated admin

Read lead records

Authenticated admin

Update lead status

Application

Does not expose delete functionality

Additional protections:

New leads receive a controlled default status.

A Supabase service_role key is not used in the browser.

Sensitive values are stored in environment variables.

.env.local is excluded from Git.

The project uses one shared business workspace.

Per-admin lead ownership is not implemented.

✅ Validation

Validation is implemented at multiple boundaries.

1. Client-side validation

The public form validates input before submission so users receive immediate feedback.

2. Server-side validation

The API validates requests again because browser validation can be bypassed.

3. Database validation

PostgreSQL constraints protect stored values, including workflow status.

4. Response validation

Admin lead records and status-update responses are validated before the interface trusts and displays them.

This layered approach prevents the application from depending on only one validation boundary.

💻 Local Setup

Prerequisites

Node.js

npm

Git

A Supabase project

Clone the repository

git clone https://github.com/offparthaaa89/leaddesk-mini.git
cd leaddesk-mini

Install dependencies

npm install

Configure Supabase

Run the migration:

supabase/migrations/0001_create_leads_table.sql

Create a dedicated administrator:

Supabase Dashboard
→ Authentication
→ Users
→ Add user

Keep public signup disabled.

🔧 Environment Variables

Create a .env.local file in the project root:

cp .env.example .env.local

Add:

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

Never commit

.env.local

Supabase secret or service_role keys

The database password

A personal or reused administrator password

▶️ Running Locally

Start the development server:

npm run dev

Open:

Public website:  http://localhost:3000
Admin login:     http://localhost:3000/admin/login
Admin dashboard: http://localhost:3000/admin

🧪 Testing

Automated checks

npm run lint
npm run build

Both commands were completed successfully before deployment.

Manual verification

Public flow

Valid lead submission

Required-field feedback

Invalid-input feedback

Network-error handling

Database persistence

Authentication flow

Correct administrator login

Generic incorrect-login error

Session persistence

Unauthenticated admin redirect

Logout

Post-logout route protection

Incognito access protection

Dashboard flow

Lead loading

Search

No-result state

All three status changes

Immediate summary-count updates

Status persistence after refresh

Failed update rollback

Interface checks

Keyboard focus visibility

Mobile, tablet, and desktop layouts

No horizontal overflow

No browser-console errors

🚀 Deployment

The application is deployed on Vercel from the connected GitHub repository.

Production environment variables

NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

Supabase Auth URL configuration

Site URL:
https://leaddesk-mini-zeta-nine.vercel.app

Redirect URLs:
http://localhost:3000/**
https://leaddesk-mini-zeta-nine.vercel.app/**

Future pushes to the connected production branch can trigger new Vercel deployments.

🧠 Design Decisions

1. Next.js and Supabase for the complete workflow

Next.js provides the public interface, protected server-rendered pages, API route handlers, routing, and deployment workflow in one TypeScript application.

Supabase provides PostgreSQL, authentication, and Row Level Security without requiring a separate custom authentication server.

2. Validation at multiple boundaries

Client validation improves usability, but it cannot be treated as a security boundary. The server validates every request again, and database constraints provide a final integrity layer.

3. Public administrator signup is disabled

Lead records contain customer contact information. Allowing unrestricted account registration could let unknown users access protected business data.

4. Lead statuses are database constrained

The workflow supports only new, contacted, and closed. Enforcing those values in PostgreSQL prevents invalid states.

5. RLS protects data at the database layer

Interface protection alone is insufficient. Row Level Security applies authorization even when the database is called directly.

6. Desktop tables become mobile cards

A six-column table works well on wide screens but is difficult to use on mobile devices. Responsive cards preserve the same information without horizontal scrolling.

7. Status updates use optimistic feedback with rollback

The interface reflects a selected status immediately. If the request fails, it restores the previous confirmed value and explains the failure.

📌 Assumptions

NorthPeak Digital is a fictional business.

The application uses one shared business lead workspace.

Administrators are created manually in Supabase.

Production demonstration leads contain fictional information.

The task requires three workflow statuses.

Public visitors can submit enquiries but cannot read them.

External CRM and email integrations are outside the current scope.

⚠️ Known Limitations

No role hierarchy

No per-administrator lead ownership

No lead deletion or editing interface

No pagination for large lead volumes

No advanced filtering or sorting

No automated email notifications

No password-recovery workflow for the fictional demo email

No status-change audit history

No automated unit, integration, or end-to-end test suite

A shared public demo account can be misused

🔭 Future Improvements

Role-based access control

Immutable status-change audit log

Pagination and server-side filtering

Lead notes and assignment

Email notifications

CSV export

Rate limiting

CAPTCHA or bot detection

Automated unit, integration, and end-to-end tests

Secure password recovery

Lead-source and conversion analytics

Custom domain and production monitoring

🤖 AI Usage

I used ChatGPT as a development assistant during planning, implementation review, debugging, UI refinement, testing preparation, and README drafting.

It helped me compare implementation approaches, understand errors, and identify security and usability checks.

I personally reviewed the suggestions, selected the project structure and design direction, implemented and adjusted the code, configured Supabase and Vercel, tested the full workflow, and verified the final behavior before submission.

🎓 Digital Heroes Task Credit

This project was created as part of a full-stack development task provided by Digital Heroes.

The implementation, design decisions, testing, deployment, and final project presentation were completed specifically for the task.

Built with Next.js, Supabase, TypeScript, and Tailwind CSS

Live: https://leaddesk-mini-zeta-nine.vercel.app
