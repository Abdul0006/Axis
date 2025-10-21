// components/json-ld.tsx
'use client'

import Script from 'next/script'

interface JSONLdProps {
  json: Record<string, any>
}

export default function JSONLd({ json }: JSONLdProps) {
  return (
    <Script
      id="json-ld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  )
}