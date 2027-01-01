import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { MainTemplate } from '@/components/templates'
import { HeroSection, FeaturesSection, RecommendationsSection } from '@/components/organisms'
import { leaveFor } from './leave'

// The Korean introduction lives on blue-rabbit.kr. It has no English version,
// so English visitors keep this page.
const KOREAN_INTRO = 'https://blue-rabbit.kr/map-brief'

export function HomePage() {
  const { i18n } = useTranslation()
  const moved = i18n.language === 'ko'

  useEffect(() => {
    if (moved) leaveFor(KOREAN_INTRO)
  }, [moved])

  if (moved) return null

  return (
    <MainTemplate>
      <HeroSection />
      <FeaturesSection />
      <RecommendationsSection />
    </MainTemplate>
  )
}
