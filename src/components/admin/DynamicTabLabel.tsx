'use client'
import React from 'react'
import { useLocale, useTranslation } from '@payloadcms/ui'

/**
 * A generalized Tab Label component that reactively switches 
 * translations based on the active content locale.
 */
const LocalizedTabLabel: React.FC<{ i18nKey: string }> = ({ i18nKey }) => {
  const locale = useLocale()
  const { i18n } = useTranslation()
  
  // Use fuzzy match for the locale (e.g. 'am' matches 'am-ET')
  const code = (locale?.code || 'en').substring(0, 2).toLowerCase()
  
  // Return the translated string manually while forcing the correct language
  return <span>{i18n.t(i18nKey as any, { lng: code })}</span>
}

/**
 * Specific tab label components for each tab in our collection.
 * These are used via the # syntax in the config.
 */
export const BasicInfoTab: React.FC = (props) => <LocalizedTabLabel i18nKey="general:basicInfo" />
export const MediaDetailsTab: React.FC = (props) => <LocalizedTabLabel i18nKey="general:mediaDetails" />
export const PricingPlansTab: React.FC = (props) => <LocalizedTabLabel i18nKey="general:pricingPlans" />

export default LocalizedTabLabel
