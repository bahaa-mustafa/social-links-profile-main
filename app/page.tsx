import { createClient } from '@/lib/supabase/server'
import type { Profile, Project, SocialLink, Skill } from '@/types'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ContactSection from '@/components/sections/ContactSection'

async function getProfile() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .maybeSingle()

  if (error && error.code !== 'PGRST116') {
    return null
  }
  return data as Profile | null
}

async function getProjects() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(6)

  if (error) {
    return []
  }
  return (data || []) as Project[]
}

async function getSocialLinks() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('social_links')
    .select('*')
    .order('display_order', { ascending: true })

  if (error) {
    return []
  }
  return (data || []) as SocialLink[]
}

async function getSkills() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .order('category', { ascending: true })

  if (error) {
    return []
  }
  return (data || []) as Skill[]
}

export default async function HomePage() {
  const profile = await getProfile()
  const projects = await getProjects()
  const socialLinks = await getSocialLinks()
  const skills = await getSkills()

  return (
    <>
      <main>
        <HeroSection profile={profile} />
        <AboutSection profile={profile} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <ContactSection profile={profile} socialLinks={socialLinks} />
      </main>
      <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-2">
            © 2024 {profile?.name || 'Your Name'}. All rights reserved.
          </p>
          <p className="text-sm">
            Built with Next.js, Supabase & Tailwind CSS
          </p>
        </div>
      </footer>
    </>
  )
}
