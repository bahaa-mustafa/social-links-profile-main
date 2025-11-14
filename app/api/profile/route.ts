import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/auth'
import { NextResponse } from 'next/server'
import type { Profile } from '@/types'

export async function GET() {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    await requireAuth()
    const supabase = await createClient()
    const body: Partial<Profile> = await request.json()

    const { data, error } = await supabase
      .from('profiles')
      .update({
        name: body.name,
        location: body.location,
        bio: body.bio,
        avatar_url: body.avatar_url,
        title: body.title,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 })
  }
}

export async function POST(request: Request) {
  try {
    await requireAuth()
    const supabase = await createClient()
    const body: Omit<Profile, 'id' | 'created_at' | 'updated_at'> = await request.json()

    const { data, error } = await supabase
      .from('profiles')
      .insert([body])
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 })
  }
}

