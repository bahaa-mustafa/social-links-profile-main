export interface Profile {
  id: string
  name: string
  location: string
  bio: string
  avatar_url?: string
  title: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  title: string
  description: string
  image_url?: string
  project_url?: string
  github_url?: string
  tech_stack?: string[]
  featured: boolean
  created_at: string
  updated_at: string
}

export interface Skill {
  id: string
  name: string
  category: 'frontend' | 'backend' | 'tools' | 'other'
  icon_url?: string
  created_at: string
}

export interface SocialLink {
  id: string
  platform: string
  url: string
  icon?: string
  display_order: number
  created_at: string
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Profile, 'id' | 'created_at' | 'updated_at'>>
      }
      projects: {
        Row: Project
        Insert: Omit<Project, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Project, 'id' | 'created_at' | 'updated_at'>>
      }
      skills: {
        Row: Skill
        Insert: Omit<Skill, 'id' | 'created_at'>
        Update: Partial<Omit<Skill, 'id' | 'created_at'>>
      }
      social_links: {
        Row: SocialLink
        Insert: Omit<SocialLink, 'id' | 'created_at'>
        Update: Partial<Omit<SocialLink, 'id' | 'created_at'>>
      }
    }
  }
}

