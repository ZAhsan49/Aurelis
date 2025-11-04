import React from 'react'
import HomeVideo from "../assets/WebsiteAssets/Spaceships 4K - AndreasGus (1080p, h264).mp4"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger, DrawSVGPlugin, SplitText } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText)
import { useRef } from 'react'

const HomePage = () => {
    const homePageRef = useRef()
        useGSAP(() => {
        ScrollTrigger.create({
            trigger: homePageRef.current,
            start: "top top",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
            scrub: 1
        })
    }, {scope: homePageRef})


    return (
        <>
            <div className="HomePage">
                <div className="HomePageContainer" ref={homePageRef}>
                    <div className="BackgroundHomeVideo">
                        <video src={HomeVideo} muted loop autoPlay disablePictureInPicture></video>
                    </div>
                    <div className="AboveBackgroundHomeVideo">
                        <div className="MidText">
                            <h1 className='midText'>The Race to Save Space</h1>
                            <p>Ensuring peace and sustainability in the final frontier</p>
                        </div>
                        <div className="EndText">
                            <h1 className='MTL'>
                                Auralis
                            </h1>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomePage
