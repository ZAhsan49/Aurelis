import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger, SplitText)
import { useRef } from 'react'

const AboutPage = () => {
    const aboutPageRef = useRef()
    const ParaRefs = useRef()


    useGSAP(() => {
        gsap.set(".EndAboutPage", {
            x: 0,
        })

        gsap.to(".EndAboutPage", {
            x: "150vh",
            rotate: "360deg",
            opacity: 1,
            scrollTrigger: {
                trigger: ".Paras",
                start: "50% 50%",
                end: "100% 50%",
                // markers: true,
                // scrub: true,
            }
        })
    })



    return (
        <>
            <div className="AboutPage" ref={aboutPageRef}>
                <div className="AboutPageContainer">
                    <div className="TopAboutPage">
                        <div className="Paras">
                            <div className="Paras1">
                                <div className="firstPara">
                                    <span>1.</span>
                                    <p className="firstPara" ref={ParaRefs}>Once, Earth was home.
                                        Once, humanity stood tall against an unimaginable invasion.</p>
                                </div>
                                <p>We fought, we lost, and we were forced to leave behind our cradle — our planet.</p>
                            </div>
                            <div className="Paras2">
                                <div className="SecondPara">
                                    <span>2.</span>
                                    <p className="SecondPara">Now, adrift among the stars, we live aboard massive interstellar vessels</p>
                                </div>
                                <p>echoes of a war that still haunts our minds. Some of us can’t sleep. Some can’t remember what peace feels like. Our memories are fractured, our spirits restless.</p>
                            </div>
                            <div className="Paras3">
                                <div className="ThirdPara">
                                    <span>3.</span>
                                    <p className="ThirdPara">This project explores healing through sound. By dividing volunteers into groups,</p>
                                </div>
                                <p>we test how different audio experiences — soothing whispers of Earth or the haunting echoes of battle — affect the mind.</p>
                            </div>

                        </div>
                    </div>
                    <div className="EndAboutPage">
                        <svg className='svg' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe-icon lucide-globe"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AboutPage
