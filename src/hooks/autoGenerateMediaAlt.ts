import { CollectionBeforeChangeHook } from 'payload'

export const autoGenerateMediaAlt: CollectionBeforeChangeHook = async ({
  data,
  req, // eslint-disable-line no-unused-vars
  operation,
  originalDoc,
}) => {
  // Use data if provided, fallback to originalDoc for partial updates
  const image = data.image || originalDoc?.image
  const name = data.name || originalDoc?.name

  console.log(`[autoGenerateMediaAlt] Operation: ${operation}`, { 
    hasImage: !!image, 
    imageLength: Array.isArray(image) ? image.length : 'not an array',
    hasName: !!name 
  })

  if ((operation === 'create' || operation === 'update') && image && Array.isArray(image) && name) {
    const { payload } = req
    
    // Determine the string base for the alt text
    const altBase = typeof name === 'object' 
      ? (name.en || name.am || Object.values(name)[0] || 'Product Image') 
      : name

    console.log(`[autoGenerateMediaAlt] Base name for Alt: ${altBase}`)

    // Update each linked media's alt text
    try {
      await Promise.all(
        image.map(async (imgId, index) => {
          // Normalize ID (handle populated object or string ID)
          const id = typeof imgId === 'string' ? imgId : (imgId as any).id
          if (!id) return

          console.log(`[autoGenerateMediaAlt] Updating media ID: ${id}`)
          
          try {
            await payload.update({
              collection: 'media',
              id: id,
              data: {
                alt: image.length > 1 ? `${altBase} - ${index + 1}` : altBase,
              },
            })
          } catch (err) {
            console.error(`[autoGenerateMediaAlt] Failed to update media ${id}:`, err)
          }
        })
      )
    } catch (err) {
      console.error(`[autoGenerateMediaAlt] Promise.all failed:`, err)
    }
  }
  
  return data
}
