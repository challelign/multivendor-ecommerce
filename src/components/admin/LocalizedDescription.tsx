'use client'
import React from 'react'
import { useLocale } from '@payloadcms/ui'

/**
 * A custom description component that reactively switches language based on the 
 * active content locale (the switcher in the sidebar).
 */
export const LocalizedDescription: React.FC<any> = (props) => {
  const locale = useLocale()
  
  // Field-level description is in props.field.admin.description
  // Or it might be passed directly in props.description
  const description = props?.field?.admin?.description || props?.description

  if (typeof description === 'object' && description !== null) {
    const activeLocale = locale?.code || 'en'
    return (
      <div className="field-description" style={{ color: 'var(--theme-elevation-400)', fontSize: '13px', marginTop: '5px' }}>
        {description[activeLocale] || description['en'] || ''}
      </div>
    )
  }

  return (
    <div className="field-description" style={{ color: 'var(--theme-elevation-400)', fontSize: '13px', marginTop: '5px' }}>
      {description || ''}
    </div>
  )
}

export default LocalizedDescription
