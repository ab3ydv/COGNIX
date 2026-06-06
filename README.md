# Cognix Dashboard 🚀

This is my take on the futuristic student dashboard. Focus was on making it feel fast and smooth—zero layout shifts, springy animations, and all that good stuff.

## Tech Used
- **Framework:** Next.js 15 (App Router)
- **Database:** Supabase
- **Styling:** Tailwind
- **Animations:** Framer Motion (strict spring physics)
- **Icons:** Lucide React

## My Core Approach

### Server vs Client
I kept all the heavy lifting (fetching course data) on the server side using RSC. The client only handles the fun stuff—hover effects, entrance animations, and sidebar toggles. This makes the initial load feel almost instant.

### Animations
I'm using Framer Motion's `layoutId` for the sidebar highlight—it just feels way more premium when it "snaps" between items. Also added a custom mesh gradient + noise texture behind the course cards to give it that "depth" without needing heavy images.

### Grid Layout
The Bento grid is fully responsive. 
- Desktop is a 4-col layout.
- Tablet drops to 2-col and collapses the sidebar labels to icons.
- Mobile stacks everything vertically and moves nav to the bottom (better for thumbs).

## How to run this locally

1. **DB Setup:** Run the `supabase_setup.sql` script in your Supabase SQL editor to create the table and seed some mock data.
2. **Env Vars:** Copy `.env.example` to `.env` and put your Supabase URL and Anon Key in there.
3. **Install & Run:**
   ```bash
   npm install
   npm run dev
   ```

Open `http://localhost:3000` and you're good to go.
