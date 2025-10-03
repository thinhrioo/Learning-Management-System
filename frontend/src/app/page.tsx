import { Hero } from '@/components/landing/Hero'
import { Features } from '@/components/landing/Features'
import { Platform } from '@/components/landing/Platform'
import { News } from '@/components/landing/News'
import { CTA } from '@/components/landing/CTA'
import { Teachers } from '@/components/landing/Teachers'
import { ToolsForTeachers } from '@/components/landing/ToolsForTeachers'
import { Assessments } from '@/components/landing/Assessments'
import { ClassManagement } from '@/components/landing/ClassManagement'
import { Discussions } from '@/components/landing/Discussions'
import { TestimonialSection } from '@/components/landing/TestimonialSection'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Platform />
       <Teachers />
      <ToolsForTeachers />
      <Assessments />
      <ClassManagement />
      <Discussions />
      <TestimonialSection />
      <News />
     
      <CTA />
    </>
  )
}