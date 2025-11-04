import React from 'react'
import HomePage from './WebPages/HomePage'
import AboutPage from './WebPages/AboutPage'
import TryPage from './WebPages/TryPage'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollSmoother } from 'gsap/all'
import { ScrollTrigger } from 'gsap/all'
import WorkingPage from './WebPages/WorkingPage'
import { AnimatePresence } from 'framer-motion'
import Transitions from './WebPages/Transitions'
gsap.registerPlugin(ScrollSmoother, ScrollTrigger)

const App = () => {
  useGSAP(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 2.8,
      effects: true,
      smoothTouch: 0.1,
    })
    return () => smoother.kill()
  }, [])
  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <AnimatePresence>
            <HomePage />
            <AboutPage />
            <TryPage />
            <WorkingPage />
          </AnimatePresence>
        </div>
      </div>

    </>
  )
}

const wrappingApp = Transitions(App)
export default wrappingApp
