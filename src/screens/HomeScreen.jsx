import React from 'react'
            // components
import { NavBar } from '../components/NavBar'
import { HeroSection } from '../components/HeroSection'
import { AboutSection } from '../components/AboutSection'
import { ExperienceSection } from '../components/ExperienceSection'
import { SkillsSection } from '../components/SkillsSection'
import { ProjectSection } from '../components/ProjectSection'
import { ContactSection} from '../components/ContactSection'
import { Footer } from '../components/Footer'

export const HomeScreen = () => {
  return (
    <>
      <div className='bg-white'>
        <NavBar />
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectSection />
        <ContactSection />
        <Footer />
      </div>
    </>
  )
}
