# Personal Profile - Next.js & Supabase

A complete personal profile website built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

## Features

- **Profile Management**: Create and manage your personal profile with avatar, bio, title, and location
- **Projects Portfolio**: Showcase your projects with images, descriptions, tech stack, and links
- **Skills Display**: Organize skills by category (frontend, backend, tools, other)
- **Social Links**: Add and manage social media and external links
- **Dashboard**: Secure admin dashboard to manage all content
- **Image Upload**: Upload images to Supabase Storage for avatars and project images
- **Authentication**: Secure login/logout using Supabase Auth
- **Dark Theme**: Beautiful dark theme matching the original design

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Supabase** (Database, Storage, Authentication)
- **React 18**

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up Supabase**:
   - Follow the instructions in `README-SUPABASE.md` to:
     - Create a Supabase project
     - Run the SQL schema (`supabase/schema.sql`)
     - Create storage buckets
     - Set up authentication

3. **Configure environment variables**:
   - Copy `.env.local.example` to `.env.local`
   - Fill in your Supabase credentials:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
     ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   - Visit [http://localhost:3000](http://localhost:3000)
   - Visit [http://localhost:3000/auth/login](http://localhost:3000/auth/login) to access the dashboard

## Project Structure

```
/
├── app/
│   ├── page.tsx              # Home page (public profile)
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── projects/
│   │   └── page.tsx          # All projects page
│   ├── dashboard/            # Admin dashboard (protected)
│   │   ├── profile/          # Profile management
│   │   ├── projects/         # Projects management
│   │   ├── skills/           # Skills management
│   │   └── social-links/     # Social links management
│   ├── api/                  # API routes
│   │   ├── profile/
│   │   ├── projects/
│   │   ├── skills/
│   │   ├── social-links/
│   │   └── upload/
│   └── auth/
│       └── login/            # Login page
├── lib/
│   ├── supabase/             # Supabase clients
│   └── auth.ts               # Auth utilities
├── types/
│   └── index.ts              # TypeScript types
└── supabase/
    └── schema.sql            # Database schema
```

## Usage

### Dashboard Access

1. Create an account in Supabase Authentication (Email provider)
2. Login at `/auth/login`
3. Access the dashboard at `/dashboard`

### Managing Content

- **Profile**: Add/edit your name, title, location, bio, and avatar
- **Projects**: Add projects with images, descriptions, tech stack, and links
- **Skills**: Add skills organized by category
- **Social Links**: Add social media and external links with custom order

### Public Pages

- `/` - Main profile page
- `/about` - Detailed about page with skills
- `/projects` - Full projects portfolio

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- etc.

Make sure to set the environment variables in your deployment platform.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key (server-side only) |

## License

This project is open source and available under the MIT License.

## Author

Bahaa Badr - [GitHub](https://github.com/bahaa-mustafa)
