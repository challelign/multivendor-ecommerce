'use client'
import React from 'react'
import { useLocale } from '@payloadcms/ui'

/**
 * A custom label component that reactively switches language based on the 
 * active content locale (the switcher in the sidebar), 
 * rather than the user profile language setting.
 */
export const LocalizedLabel: React.FC<any> = (props) => {
  const locale = useLocale()
  
  // Field-level label is in props.field.label
  // Tab-level label might be in props.label or props.tab.label
  // Depending on how Payload passes it to the component
  const label = props?.field?.label || props?.tab?.label || props?.label

  if (typeof label === 'object' && label !== null) {
    const activeLocale = locale?.code || 'en'
    return <span>{label[activeLocale] || label['en'] || ''}</span>
  }

  return <span>{label || ''}</span>
}

export default LocalizedLabel
