


import React, { useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/all'
import gsap from 'gsap'
import WorkingPage from './WorkingPage'
// import { useRef } from 'react'
gsap.registerPlugin(ScrollTrigger)

const TryPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        dateOfBirth: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        
        if (!formData.name || !formData.email || !formData.dateOfBirth) {
            alert('Please fill all fields')
            return
        }

        // Get existing patients from localStorage
        const savedPatients = localStorage.getItem('patients')
        const patients = savedPatients ? JSON.parse(savedPatients) : []

        // Create new patient with unique ID
        const newPatient = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            dateOfBirth: formData.dateOfBirth,
            patientNumber: patients.length + 1
        }

        // Update patients list
        const updatedPatients = [...patients, newPatient]

        // Save to localStorage
        localStorage.setItem('patients', JSON.stringify(updatedPatients))

        // Reset form
        setFormData({
            name: '',
            email: '',
            dateOfBirth: ''
        })

        alert(`Patient ${String(newPatient.patientNumber).padStart(3, '0')} registered successfully!`)
    }


    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".main",
                start: "50% 50%",
                end: "100% 50%",
                scrub: 2,
                pin: true
            }
        })

        gsap.set(".CenterWelcome", {
            opacity: 1
        })

        gsap.set(".leftEnter, .rightEnter, .left2Enter", {
            opacity: 1
        })


        tl.to(".top", {
            top: "-50%"
        }, "a")
            .to(".bottom", {
                bottom: "-50%"
            }, "a")
            .to(".TopH1", {
                top: "80%"
            }, "a")
            .to(".BottomH1", {
                bottom: "-20%"
            }, "a")
            .from(".CenterWelcome", {
                y: 100,
                opacity: 0
            }, "a")

    })
    return (
        <>
            <div className="main">
                <div className="top">
                    <h1 className="TopH1">Launch</h1>
                </div>
                <div className="center">
                    <div className="TryPage">
                        <div className="TryPageContainer">
                            <div className="TopTryPageContainer">
                                <h2>Try Us</h2>
                            </div>
                            <div className="MiddleTryPageContainer">
                                <div className="MiddleTryPageForm">
                                    <div className="MiddlePageForm">
                                        <form className="form-container" onSubmit={handleSubmit}>
                                            <div className="MiddleTryH1">
                                                <h2>Enter Details</h2>
                                            </div>
                                            <div className="ProfileSelector">
                                                <img src="https://tse4.mm.bing.net/th/id/OIP.Gc7oUdYIIdVunxgwfDT07gHaFO?rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
                                            </div>
                                            <div className="form-grid" id="form">
                                                <div className="form-row">
                                                    <input
                                                        type="text"
                                                        placeholder="Full Name"
                                                        id="First-Name"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        required
                                                        className="input-field"
                                                    />
                                                </div>

                                                <div className="form-column">
                                                    <input
                                                        type="email"
                                                        placeholder="Email"
                                                        id="Email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        className="input-field"
                                                    />
                                                    <input
                                                        type="date"
                                                        name="dateOfBirth"
                                                        value={formData.dateOfBirth}
                                                        onChange={handleChange}
                                                        required
                                                        className="input-field"
                                                    />
                                                </div>

                                                <button type="submit" className="submit-btn">
                                                    Submit
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bottom">
                    <h1 className="BottomH1">Launch</h1>
                </div>
            </div>
        </>
    )
}

export default TryPage

