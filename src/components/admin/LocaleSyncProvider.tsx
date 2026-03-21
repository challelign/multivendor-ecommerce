'use client'

import React, { useEffect, useRef } from 'react'
import { useLocale, useTranslation } from '@payloadcms/ui'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'

/**
 * A global provider injected into Payload config that bidirectionally 
 * synchronizes the Payload Admin UI language (Profile Language) with the Content Locale (Data Language).
 */
export const LocaleSyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const contentLocale = useLocale()
  const { i18n, switchLanguage } = useTranslation()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const lastContentRef = useRef<string | undefined>(undefined)
  const lastAdminRef = useRef<string | undefined>(undefined)

  useEffect(() => {
    // Current strings (e.g., "en", "am")
    const adminLangCode = i18n.language?.substring(0, 2).toLowerCase()
    const contentLangCode = contentLocale?.code?.substring(0, 2).toLowerCase()

    // Initialize refs silently on first render
    if (!lastContentRef.current) lastContentRef.current = contentLangCode
    if (!lastAdminRef.current) lastAdminRef.current = adminLangCode

    // 1. If Content Locale changes (via Sidebar or URL)
    if (contentLangCode && contentLangCode !== lastContentRef.current) {
        lastContentRef.current = contentLangCode
        
        // Push the change to Admin UI language
        if (adminLangCode !== contentLangCode && ['en', 'am'].includes(contentLangCode)) {
            lastAdminRef.current = contentLangCode
            if (switchLanguage) {
              switchLanguage(contentLangCode as any)
            }
        }
    } 
    // 2. If Admin UI Profile Language changes (via Profile Settings menu)
    else if (adminLangCode && adminLangCode !== lastAdminRef.current) {
        lastAdminRef.current = adminLangCode
        
        // Push the change to Content Locale (via URL parameters)
        if (contentLangCode !== adminLangCode && ['en', 'am'].includes(adminLangCode)) {
            lastContentRef.current = adminLangCode
            
            // Only update the URL if we are in the admin panel / collections view where searchParams exist
            // This prevents replacing the URL on arbitrary pages.
            const params = new URLSearchParams(searchParams?.toString() || '')
            params.set('locale', adminLangCode)
            router.replace(`${pathname}?${params.toString()}`)
        }
    }
  }, [contentLocale?.code, i18n.language, i18n, searchParams, pathname, router, switchLanguage])

  return <>{children}</>
}
