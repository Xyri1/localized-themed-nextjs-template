'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function setLocale(locale: string, currentPath?: string) {
    const cookieStore = await cookies()
    cookieStore.set('locale', locale)
    redirect(currentPath ?? '/')
}