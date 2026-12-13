# JCAD Academy

JCAD Academy is a Java learning website with lessons, quizzes, and hands-on practice tasks. The hosted static website uses Supabase Auth for username-and-password accounts and Supabase Postgres for progress that follows a learner across devices.

## Accounts and saved progress

Learners create a username and password. The website uses a hidden synthetic email address for Supabase Auth, so users never need to enter or confirm an email address. Lesson completion, best quiz scores, and verified practice tasks are saved to the learner's Supabase account. Code drafts remain on the device where they were written.

The browser uses only the Supabase project URL and publishable/anon key. Never put a Supabase `service_role` or secret key in this website or in GitHub. The progress table uses row-level security, and database writes go through a function that only updates the signed-in learner's own record.

The previous server-backed team/admin learner listing is not included in the Supabase browser version.

## Configure Supabase

1. Create a Supabase project.
2. In the Supabase SQL Editor, run the contents of `supabase-schema.sql`.
3. In **Authentication → URL Configuration**, set the deployed website as the Site URL and add the deployed address and local development address to the allowed redirect URLs. For example, add `http://127.0.0.1:8000/**` when using the local static server.
4. In **Authentication → Providers → Email**, enable email/password sign-in. Under **User Signups**, turn off **Confirm email** because JCad Academy hides the synthetic email address from users.
5. In **Project Settings → API**, copy the Project URL and the publishable key (or legacy anon key) into `supabase-config.js`. These values are meant for browser use; do not use a secret or service-role key.
6. Publish the static website to GitHub Pages, Cloudflare Pages, or another static host. No build command is required; use the project root as the site directory.
7. Test a new username/password signup, login, lesson/quiz/task progress, logout, and login from another browser or device.

The website shows a setup message until both values in `supabase-config.js` are filled in. Account data is stored in Supabase, not in the GitHub repository. Do not commit any private service-role key or database password.

Guest progress remains on the current browser. When a guest creates or logs into a cloud account, the guest progress is merged into that account. The website caches its static files and can continue to be used offline; cloud progress synchronizes when internet access returns.

## Local development

For the browser-only version, serve the project folder over HTTP (for example, `python -m http.server 8000`) and open `http://127.0.0.1:8000/`. The local address can also be added to Supabase's allowed redirect URLs.

The separate Java server and Swing application remain available for local use. The Java server has its own legacy username/password account database and does not share accounts or progress with Supabase.

## Java desktop application

The separate Swing application is in `src/main/java/com/practice/codequest/JCad.java`. On Windows, run `run.bat` with Java 21 and Maven installed.
