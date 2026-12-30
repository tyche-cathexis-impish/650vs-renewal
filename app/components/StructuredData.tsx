import { WithContext, Organization, WebSite, LocalBusiness } from 'schema-dts'

interface StructuredDataProps {
  type: 'organization' | 'website' | 'localBusiness'
}

export default function StructuredData({ type }: StructuredDataProps) {
  const getStructuredData = () => {
    const baseUrl = 'https://650vs.com'
    
    switch (type) {
      case 'organization':
        const organizationData: WithContext<Organization> = {
          '@type': 'Organization',
          '@context': 'https://schema.org',
          name: 'ロッコービデオサービス',
          alternateName: '650vs',
          description: '茨城県・千葉県全域に対応する映像制作サービスです。企業PR動画、自治体・官公庁の映像、イベント・発表会の撮影を、企画から編集まで一貫してサポート。東京など関東近県もご相談ください。',
          url: baseUrl,
          logo: `${baseUrl}/logo.png`,
          image: `${baseUrl}/og-image.jpg`,
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            availableLanguage: 'Japanese'
          },
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'JP',
            addressRegion: '茨城県',
            addressLocality: '鹿嶋市'
          },
          areaServed: [
            { '@type': 'AdministrativeArea', name: '茨城県' },
            { '@type': 'AdministrativeArea', name: '千葉県' }
          ],
          foundingDate: '2021-10',
          sameAs: [
            'https://tamulamail.wixsite.com/tamulapastwork-jp'
          ]
        }
        return organizationData

      case 'website':
        const websiteData: WithContext<WebSite> = {
          '@type': 'WebSite',
          '@context': 'https://schema.org',
          name: 'ロッコービデオサービス',
          description: '映像制作・撮影・編集のプロフェッショナル',
          url: baseUrl,
          publisher: {
            '@type': 'Organization',
            name: 'ロッコービデオサービス'
          }
        }
        return websiteData

      case 'localBusiness':
        const localBusinessData: WithContext<LocalBusiness> = {
          '@type': 'LocalBusiness',
          '@context': 'https://schema.org',
          name: 'ロッコービデオサービス',
          description: '茨城県・千葉県全域に対応する映像制作サービスです。企業PR動画、自治体・官公庁の映像、イベント・発表会の撮影を、企画から編集まで一貫してサポート。東京など関東近県もご相談ください。',
          url: baseUrl,
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'JP',
            addressRegion: '茨城県',
            addressLocality: '鹿嶋市'
          },
          openingHours: 'Mo-Fr 09:00-18:00',
          areaServed: [
            { '@type': 'AdministrativeArea', name: '茨城県' },
            { '@type': 'AdministrativeArea', name: '千葉県' }
          ],
          priceRange: '$$',
          image: `${baseUrl}/og-image.jpg`,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: '映像制作サービス',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: '企業PR動画制作',
                  description: '企業のPR動画の企画から撮影、編集まで一貫対応'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'イベント撮影',
                  description: '各種イベントの撮影と編集'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: '映像編集',
                  description: '映像素材の編集・音響調整'
                }
              }
            ]
          }
        }
        return localBusinessData

      default:
        return null
    }
  }

  const structuredData = getStructuredData()

  if (!structuredData) return null

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData)
      }}
    />
  )
}