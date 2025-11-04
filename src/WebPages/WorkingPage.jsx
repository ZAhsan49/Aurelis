import React, { useState, useEffect, useRef } from 'react'
import SongChaos from '../assets/WebsiteAssets/SongChaos.mp3'
import SongPeace from '../assets/WebsiteAssets/SongPeace.mp3'

const WorkingPage = () => {
    const [patients, setPatients] = useState([])
    const [groupA, setGroupA] = useState([])
    const [groupB, setGroupB] = useState([])
    const [draggedPatient, setDraggedPatient] = useState(null)
    const [isPlayingA, setIsPlayingA] = useState(false)
    const [isPlayingB, setIsPlayingB] = useState(false)
    const [progressA, setProgressA] = useState({}) // { patientId: progress }
    const [progressB, setProgressB] = useState({}) // { patientId: progress }
    
    const audioRefA = useRef(null)
    const audioRefB = useRef(null)

    useEffect(() => {
        // Load patients from localStorage
        const loadPatients = () => {
            const savedPatients = localStorage.getItem('patients')
            if (savedPatients) {
                setPatients(JSON.parse(savedPatients))
            }
        }

        // Load group assignments
        const loadGroups = () => {
            const savedGroupA = localStorage.getItem('groupA')
            const savedGroupB = localStorage.getItem('groupB')
            if (savedGroupA) setGroupA(JSON.parse(savedGroupA))
            if (savedGroupB) setGroupB(JSON.parse(savedGroupB))
        }

        // Initial load
        loadPatients()
        loadGroups()

        // Listen for storage changes (in case another tab updates it)
        window.addEventListener('storage', loadPatients)

        // Poll for changes every second (for same-tab updates)
        const interval = setInterval(() => {
            loadPatients()
            loadGroups()
        }, 1000)

        return () => {
            window.removeEventListener('storage', loadPatients)
            clearInterval(interval)
        }
    }, [])

    // Get unassigned patients (not in any group)
    const unassignedPatients = patients.filter(
        patient => !groupA.some(p => p.id === patient.id) && !groupB.some(p => p.id === patient.id)
    )

    // Drag handlers
    const handleDragStart = (patient, sourceGroup) => {
        setDraggedPatient({ patient, sourceGroup })
    }

    const handleDragOver = (e) => {
        e.preventDefault()
    }

    const handleDrop = (targetGroup) => {
        if (!draggedPatient) return

        const { patient, sourceGroup } = draggedPatient

        // Remove from source group
        if (sourceGroup === 'groupA') {
            const newGroupA = groupA.filter(p => p.id !== patient.id)
            setGroupA(newGroupA)
            localStorage.setItem('groupA', JSON.stringify(newGroupA))
        } else if (sourceGroup === 'groupB') {
            const newGroupB = groupB.filter(p => p.id !== patient.id)
            setGroupB(newGroupB)
            localStorage.setItem('groupB', JSON.stringify(newGroupB))
        }

        // Add to target group
        if (targetGroup === 'groupA') {
            const newGroupA = [...groupA.filter(p => p.id !== patient.id), patient]
            setGroupA(newGroupA)
            localStorage.setItem('groupA', JSON.stringify(newGroupA))
        } else if (targetGroup === 'groupB') {
            const newGroupB = [...groupB.filter(p => p.id !== patient.id), patient]
            setGroupB(newGroupB)
            localStorage.setItem('groupB', JSON.stringify(newGroupB))
        }

        setDraggedPatient(null)
    }

    const handleDragEnd = () => {
        setDraggedPatient(null)
    }

    const handleRemovePatient = (patientId) => {
        if (!window.confirm('Are you sure you want to remove this patient?')) {
            return
        }

        // Remove from patients list
        const updatedPatients = patients.filter(p => p.id !== patientId)
        setPatients(updatedPatients)
        localStorage.setItem('patients', JSON.stringify(updatedPatients))

        // Remove from Group A if present
        const updatedGroupA = groupA.filter(p => p.id !== patientId)
        setGroupA(updatedGroupA)
        localStorage.setItem('groupA', JSON.stringify(updatedGroupA))

        // Remove from Group B if present
        const updatedGroupB = groupB.filter(p => p.id !== patientId)
        setGroupB(updatedGroupB)
        localStorage.setItem('groupB', JSON.stringify(updatedGroupB))
    }

    const handlePlayPauseA = () => {
        if (isPlayingA) {
            audioRefA.current.pause()
            setIsPlayingA(false)
        } else {
            audioRefA.current.play()
            setIsPlayingA(true)
            // Pause Group B if playing
            if (isPlayingB) {
                audioRefB.current.pause()
                setIsPlayingB(false)
            }
        }
    }

    const handlePlayPauseB = () => {
        if (isPlayingB) {
            audioRefB.current.pause()
            setIsPlayingB(false)
        } else {
            audioRefB.current.play()
            setIsPlayingB(true)
            // Pause Group A if playing
            if (isPlayingA) {
                audioRefA.current.pause()
                setIsPlayingA(false)
            }
        }
    }

    // Update progress for Group A patients
    useEffect(() => {
        let interval
        if (isPlayingA && groupA.length > 0) {
            interval = setInterval(() => {
                setProgressA(prev => {
                    const newProgress = { ...prev }
                    groupA.forEach(patient => {
                        const currentProgress = newProgress[patient.id] || 50 // Start at middle (50)
                        
                        // Random change: can go up or down, or stay similar
                        const randomChange = (Math.random() - 0.5) * 8 // Range: -4 to +4
                        
                        // Occasional bigger jumps for drama
                        const bigJump = Math.random() < 0.1 ? (Math.random() - 0.5) * 20 : 0
                        
                        let nextProgress = currentProgress + randomChange + bigJump
                        
                        // Keep within bounds (0-100)
                        nextProgress = Math.max(0, Math.min(100, nextProgress))
                        
                        newProgress[patient.id] = nextProgress
                    })
                    return newProgress
                })
            }, 150) // Update every 150ms
        }
        return () => clearInterval(interval)
    }, [isPlayingA, groupA])

    // Update progress for Group B patients
    useEffect(() => {
        let interval
        if (isPlayingB && groupB.length > 0) {
            interval = setInterval(() => {
                setProgressB(prev => {
                    const newProgress = { ...prev }
                    groupB.forEach(patient => {
                        const currentProgress = newProgress[patient.id] || 50 // Start at middle (50)
                        
                        // Random change: can go up or down, or stay similar
                        const randomChange = (Math.random() - 0.5) * 8 // Range: -4 to +4
                        
                        // Occasional bigger jumps for drama
                        const bigJump = Math.random() < 0.1 ? (Math.random() - 0.5) * 20 : 0
                        
                        let nextProgress = currentProgress + randomChange + bigJump
                        
                        // Keep within bounds (0-100)
                        nextProgress = Math.max(0, Math.min(100, nextProgress))
                        
                        newProgress[patient.id] = nextProgress
                    })
                    return newProgress
                })
            }, 150) // Update every 150ms
        }
        return () => clearInterval(interval)
    }, [isPlayingB, groupB])

    // Get color based on progress
    const getProgressColor = (progress) => {
        if (progress < 25) {
            return '#ff0000' // Red
        } else if (progress < 60) {
            // Gradient from red to green
            const ratio = (progress - 25) / 35 // 0 to 1
            const red = Math.floor(255 * (1 - ratio))
            const green = Math.floor(255 * ratio)
            return `rgb(${red}, ${green}, 0)`
        } else {
            return '#00ff00' // Green
        }
    }

    return (
        <>
            <>
                {patients.length === 0 ? "" : <div className="WorkingPage">
                    <div className="WorkingPageContainer">
                        <div className="PatientsColumnContainer">
                            <div className="Patients">
                                <h1>Patients</h1>
                                {patients.length === 0 ? (
                                    <div className="NoPatients">
                                        <p>No patients registered yet. Please add patients in the form above.</p>
                                    </div>
                                ) : unassignedPatients.length === 0 ? (
                                    <div className="NoPatients">
                                        <p className='noPats'>All patients have been assigned to groups.</p>
                                    </div>
                                ) : (
                                    unassignedPatients.map((patient) => (
                                        <div 
                                            key={patient.id} 
                                            className="PatientOne"
                                            draggable
                                            onDragStart={() => handleDragStart(patient, 'unassigned')}
                                            onDragEnd={handleDragEnd}
                                            style={{ cursor: 'grab', position: 'relative' }}
                                        >
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    handleRemovePatient(patient.id)
                                                }}
                                                style={{
                                                    position: 'absolute',
                                                    top: '5px',
                                                    right: '5px',
                                                    background: '#ff4444',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '50%',
                                                    width: '24px',
                                                    height: '24px',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '16px',
                                                    fontWeight: 'bold',
                                                    zIndex: 10
                                                }}
                                                title="Remove patient"
                                            >
                                                ×
                                            </button>
                                            <img src="https://tse4.mm.bing.net/th/id/OIP.Gc7oUdYIIdVunxgwfDT07gHaFO?rs=1&pid=ImgDetMain&o=7&rm=3" alt={patient.name} />
                                            <div className="H1s">
                                                <h1>Patient {String(patient.patientNumber).padStart(3, '0')}</h1>
                                                <h1 style={{ fontSize: '14px' }}>{patient.name}</h1>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                        <div className="GroupsContainer">
                            <div className="GroupAColumnContainer">
                                <div 
                                    className="GroupA"
                                    onDragOver={handleDragOver}
                                    onDrop={() => handleDrop('groupA')}
                                >
                                    <h1>Group A</h1>
                                    <div className="SVG" onClick={handlePlayPauseA} style={{ cursor: 'pointer' }}>
                                        {isPlayingA ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <rect x="6" y="4" width="4" height="16"></rect>
                                                <rect x="14" y="4" width="4" height="16"></rect>
                                            </svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                                            </svg>
                                        )}
                                    </div>
                                    <audio ref={audioRefA} src={SongPeace} loop />
                                    {groupA.length === 0 ? (
                                        <div className="NoPatients" style={{ padding: '20px', textAlign: 'center', opacity: 0.6 }}>
                                            <p className='noPats'>Drag and drop patients here</p>
                                        </div>
                                    ) : (
                                        groupA.map((patient) => (
                                            <div 
                                                key={patient.id} 
                                                className="GroupAMemberOne"
                                                draggable
                                                onDragStart={() => handleDragStart(patient, 'groupA')}
                                                onDragEnd={handleDragEnd}
                                                style={{ cursor: 'grab', position: 'relative' }}
                                            >
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        handleRemovePatient(patient.id)
                                                    }}
                                                    style={{
                                                        position: 'absolute',
                                                        top: '5px',
                                                        right: '5px',
                                                        background: '#ff4444',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '50%',
                                                        width: '24px',
                                                        height: '24px',
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '16px',
                                                        fontWeight: 'bold',
                                                        zIndex: 10
                                                    }}
                                                    title="Remove patient"
                                                >
                                                    ×
                                                </button>
                                                <div className="LeftGroupAMemberOne">
                                                    <img src="https://tse4.mm.bing.net/th/id/OIP.Gc7oUdYIIdVunxgwfDT07gHaFO?rs=1&pid=ImgDetMain&o=7&rm=3" alt={patient.name} />
                                                    <h1>Patient {String(patient.patientNumber).padStart(3, '0')}</h1>
                                                </div>
                                                <div className="RightGroupAMemberOne">
                                                    <div className="rangeWrapper">
                                                        <input
                                                            value={progressA[patient.id] || 0}
                                                            max="100"
                                                            min="0"
                                                            className="kawaii"
                                                            type="range"
                                                            readOnly
                                                            style={{
                                                                '--base': getProgressColor(progressA[patient.id] || 0),
                                                                pointerEvents: 'none'
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                            <div className="GroupBColumnConainer">
                                <div 
                                    className="GroupB"
                                    onDragOver={handleDragOver}
                                    onDrop={() => handleDrop('groupB')}
                                >
                                    <div className="SVG" onClick={handlePlayPauseB} style={{ cursor: 'pointer' }}>
                                        {isPlayingB ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <rect x="6" y="4" width="4" height="16"></rect>
                                                <rect x="14" y="4" width="4" height="16"></rect>
                                            </svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                                            </svg>
                                        )}
                                    </div>
                                    <audio ref={audioRefB} src={SongChaos} loop />
                                    <h1>Group B</h1>
                                    {groupB.length === 0 ? (
                                        <div className="NoPatients" style={{ padding: '20px', textAlign: 'center', opacity: 0.6 }}>
                                            <p className='noPats'>Drag and drop patients here</p>
                                        </div>
                                    ) : (
                                        groupB.map((patient) => (
                                            <div 
                                                key={patient.id} 
                                                className="GroupBMemberOne"
                                                draggable
                                                onDragStart={() => handleDragStart(patient, 'groupB')}
                                                onDragEnd={handleDragEnd}
                                                style={{ cursor: 'grab', position: 'relative' }}
                                            >
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        handleRemovePatient(patient.id)
                                                    }}
                                                    style={{
                                                        position: 'absolute',
                                                        top: '5px',
                                                        right: '5px',
                                                        background: '#ff4444',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '50%',
                                                        width: '24px',
                                                        height: '24px',
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '16px',
                                                        fontWeight: 'bold',
                                                        zIndex: 10
                                                    }}
                                                    title="Remove patient"
                                                >
                                                    ×
                                                </button>
                                                <div className="LeftGroupBMemberOne">
                                                    <img src="https://tse4.mm.bing.net/th/id/OIP.Gc7oUdYIIdVunxgwfDT07gHaFO?rs=1&pid=ImgDetMain&o=7&rm=3" alt={patient.name} />
                                                    <h1>Patient {String(patient.patientNumber).padStart(3, '0')}</h1>
                                                </div>
                                                <div className="RightGroupBMemberOne">
                                                    <div className="rangeWrapper">
                                                        <input
                                                            value={progressB[patient.id] || 0}
                                                            max="100"
                                                            min="0"
                                                            className="kawaii"
                                                            type="range"
                                                            readOnly
                                                            style={{
                                                                '--base': getProgressColor(progressB[patient.id] || 0),
                                                                pointerEvents: 'none'
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>}
            </>
        </>
    )
}

export default WorkingPage
