JOHN JANET — CINEMATIC CREATIVE PORTFOLIO
========================================

DESIGN
Premium cinematic creative studio direction: black, plum and purple only; lavender highlights; animated hero portrait, orbital rings, floating service artwork, email automation visual, motion marquee, scroll reveals and responsive layouts.

FILES
index.html       Public website
admin.html       Private project dashboard
admin.js         Supabase authentication, project CRUD and uploads
site.js          Public published-project gallery and working filters
style.css        Public visual system and animations
admin.css        Dashboard styling
config.js        Supabase URL/key and social destinations
supabase-setup.sql Database/storage setup (only run if table/policies are missing)
assets/portrait.webp Your supplied portrait

SETUP
1. Open config.js and replace PASTE_YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY_HERE with your Supabase publishable/anon key.
   Do NOT use a service_role key or database password.
2. Keep your existing Supabase project and storage bucket portfolio-media.
3. The dashboard expects public.portfolio_projects and public.admin_users(user_id). If your portfolio_projects table and policies already exist, do not rerun SQL unnecessarily.
4. Upload the contents of this folder to your existing GitHub repository, preserving the assets folder.
5. Deploy the repository through Vercel as a static site (Framework Preset: Other; build command blank; output directory .).
6. Open /admin.html and sign in with the Supabase admin account.
7. Test Create New Project, upload cover, publish, public gallery, edit, unpublish and delete.

IMPORTANT
The website does not include any fabricated portfolio case studies. The public gallery starts empty until you publish your own work.
Behance is the main creative portfolio destination. Upwork is a separate freelance services link.
Contact email is blank until you add it in config.js; the contact button will explain this until configured.
Supabase RLS and Storage policies must be verified in your project before public launch. Never expose the service_role key.


LATEST PORTFOLIO DETAILS
- Contact email: johnjanetoluwatoyin@gmail.com.
- Toolkit section: Klaviyo, Shopify, Canva, Figma, Make.com, Google Flow and CapCut. Edit if needed.
- Feedback section contains no fabricated reviews. Publish only genuine client-approved feedback.
- Behance is the main creative portfolio link. Upwork is shown separately for freelance services.
