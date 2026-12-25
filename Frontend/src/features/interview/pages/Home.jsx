import React, { useState, useRef, useEffect } from 'react'
import "../style/home.css"
import { useInterview } from '../hooks/useInterview.js'
import { useAuth } from '../../auth/hooks/useAuth.js'
import { useNavigate } from 'react-router'

const QUICK_TEMPLATES = [
    {
        id: "fullstack",
        title: "Full Stack",
        description: "Senior Full Stack Engineer (React, Node.js, Express, MongoDB, Docker, AWS). Responsibilities include designing scalable RESTful APIs, building responsive frontend components, optimizing database performance, and implementing CI/CD pipelines."
    },
    {
        id: "react",
        title: "React",
        description: "Staff Frontend Engineer specializing in React 19, TypeScript, Next.js, and high-performance web applications. Requires strong mastery of state management, design systems, Web Vitals optimization, and micro-frontend architecture."
    },
    {
        id: "backend",
        title: "Cloud Backend",
        description: "Senior Backend Engineer with deep expertise in Node.js/Go, distributed systems, PostgreSQL, Redis caching, message queues (Kafka/RabbitMQ), and Kubernetes cloud deployment."
    }
]

const PLAN_INCLUDES = [
    {
        label: "Role fit",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
            </svg>
        )
    },
    {
        label: "Technical questions",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        )
    },
    {
        label: "STAR guidance",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        )
    },
    {
        label: "Prep roadmap",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
        )
    }
]

const LOADING_MESSAGES = [
    "Analyzing target job competencies & requirements...",
    "Parsing candidate background & tech stack alignment...",
    "Calibrating objective match score...",
    "Generating deep scenario-based technical questions...",
    "Synthesizing STAR-method behavioral interview answers...",
    "Crafting day-by-day targeted preparation roadmap..."
]

const Home = () => {
    const { loading, generateReport, reports } = useInterview()
    const { user, handleLogout } = useAuth()
    const [jobDescription, setJobDescription] = useState("")
    const [activeTemplateId, setActiveTemplateId] = useState(null)
    const [profileTab, setProfileTab] = useState("resume")
    const [selfDescription, setSelfDescription] = useState("")
    const [selectedFile, setSelectedFile] = useState(null)
    const [dragActive, setDragActive] = useState(false)
    const [error, setError] = useState("")
    const [loadingStep, setLoadingStep] = useState(0)
    const resumeInputRef = useRef(null)

    const navigate = useNavigate()

    useEffect(() => {
        if (!loading) {
            return
        }

        const interval = setInterval(() => {
            setLoadingStep(prev => (prev + 1) % LOADING_MESSAGES.length)
        }, 3500)

        return () => clearInterval(interval)
    }, [loading])

    const handleFileChange = (e) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.type !== "application/pdf") {
                setError("Please upload a PDF file only.")
                return
            }
            if (file.size > 3 * 1024 * 1024) {
                setError("PDF file must be 3 MB or smaller.")
                return
            }
            setSelectedFile(file)
            setError("")
        }
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(true)
    }

    const handleDragLeave = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)

        const file = e.dataTransfer.files?.[0]
        if (file) {
            if (file.type !== "application/pdf") {
                setError("Only PDF resumes are supported.")
                return
            }
            if (file.size > 3 * 1024 * 1024) {
                setError("PDF file must be 3 MB or smaller.")
                return
            }
            setSelectedFile(file)
            setError("")
            if (resumeInputRef.current) {
                const dataTransfer = new DataTransfer()
                dataTransfer.items.add(file)
                resumeInputRef.current.files = dataTransfer.files
            }
        }
    }

    const handleRemoveFile = (e) => {
        e.stopPropagation()
        setSelectedFile(null)
        if (resumeInputRef.current) {
            resumeInputRef.current.value = ""
        }
    }

    const handleApplyTemplate = (template) => {
        setJobDescription(template.description)
        setActiveTemplateId(template.id)
        setError("")
    }

    const handleJobDescriptionChange = (e) => {
        setJobDescription(e.target.value)
        if (activeTemplateId) setActiveTemplateId(null)
    }

    const handleGenerateReport = async () => {
        setError("")

        if (!jobDescription.trim()) {
            setError("Please provide a target job description.")
            return
        }

        const resumeFile = selectedFile || resumeInputRef.current?.files?.[0]

        if (!resumeFile && !selfDescription.trim()) {
            setError("Please upload a PDF resume or switch to Write summary to describe your background.")
            return
        }

        setLoadingStep(0)
        const data = await generateReport({
            jobDescription,
            selfDescription,
            resumeFile
        })

        if (!data) {
            setError("Failed to generate interview strategy. Please try again.")
            return
        }

        navigate(`/interview/${data._id}`)
    }

    const handleLogoutClick = async () => {
        await handleLogout()
        navigate('/')
    }

    const formatFileSize = (bytes) => {
        if (!bytes) return ""
        const kb = bytes / 1024
        if (kb < 1024) return `${kb.toFixed(1)} KB`
        return `${(kb / 1024).toFixed(1)} MB`
    }

    const displayName = user?.username || user?.name || user?.email || "Account"
    const initials = displayName
        .split(/[\s@._-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0]?.toUpperCase())
        .join("") || "HP"

    if (loading) {
        return (
            <main className='brand-loader-container'>
                <div className='brand-spinner' />
                <div className='brand-loader-text'>
                    <h2>Generating Your Interview Plan</h2>
                    <p>{LOADING_MESSAGES[loadingStep]}</p>
                </div>
            </main>
        )
    }

    return (
        <div className='home-page'>
            {/* ── Clean Full-Width Topbar ── */}
            <header className='home-topbar'>
                <div className='home-topbar__inner'>
                    <div className='home-brand' onClick={() => navigate('/')}>
                        <span className='home-brand__icon' aria-label='HirePrep icon'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" />
                                <path d="M2 12l10 5 10-5" />
                            </svg>
                        </span>
                        <span className='home-brand__title'>
                            <span className='home-brand__accent'>Hire</span>Prep
                        </span>
                    </div>

                    <div className='topbar-right'>
                        {user && (
                            <div className='user-pill'>
                                <span className='user-pill__avatar'>{initials}</span>
                                <span className='user-pill__name'>{displayName}</span>
                            </div>
                        )}
                        <button onClick={handleLogoutClick} className='topbar-logout' title='Log out of your account'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" y1="12" x2="9" y2="12" />
                            </svg>
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className='home-main'>
                {/* ── Split Interview Setup Card ── */}
                <section className='setup-card'>
                    {/* Left Brand Hero Panel */}
                    <aside className='setup-hero'>
                        <div className='setup-hero__content'>
                            <div className='setup-eyebrow'>
                                <span className='setup-eyebrow__line' />
                                <span>INTERVIEW SETUP</span>
                            </div>

                            <h1 className='setup-hero__title'>
                                Prepare for
                                <br />
                                your next role.
                            </h1>

                            <p className='setup-hero__desc'>
                                Bring the job requirements and your background together in a tailored practice plan.
                            </p>

                            <div className='setup-hero__divider' />

                            <div className='setup-includes'>
                                <p className='setup-includes__label'>Your plan includes</p>
                                <ul className='setup-includes__list'>
                                    {PLAN_INCLUDES.map((item) => (
                                        <li key={item.label} className='setup-includes__item'>
                                            <span className='setup-includes__icon'>{item.icon}</span>
                                            <span>{item.label}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Decorative Concentric Arc Rings */}
                        <div className='setup-hero__arcs' aria-hidden='true'>
                            <span className='setup-arc setup-arc--1' />
                            <span className='setup-arc setup-arc--2' />
                            <span className='setup-arc setup-arc--3' />
                        </div>
                    </aside>

                    {/* Right Structured Form Panel */}
                    <div className='setup-form'>
                        {/* Section 1: Job Description */}
                        <div className='setup-section'>
                            <div className='setup-section__header'>
                                <span className='setup-section__icon'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                    </svg>
                                </span>
                                <h2>Job description</h2>
                                <span className='setup-section__meta'>Required</span>
                            </div>

                            <p className='setup-section__hint'>
                                Paste the role requirements or start with an example.
                            </p>

                            <div className='examples-row'>
                                <span className='examples-label'>Examples</span>
                                {QUICK_TEMPLATES.map((tmpl) => (
                                    <button
                                        key={tmpl.id}
                                        type='button'
                                        className={`example-chip ${activeTemplateId === tmpl.id ? 'example-chip--active' : ''}`}
                                        onClick={() => handleApplyTemplate(tmpl)}
                                    >
                                        {tmpl.title}
                                    </button>
                                ))}
                            </div>

                            <div className='setup-textarea-wrap'>
                                <textarea
                                    value={jobDescription}
                                    onChange={handleJobDescriptionChange}
                                    className='setup-textarea'
                                    placeholder="Paste the job description here..."
                                    maxLength={5000}
                                />
                                <span className={`setup-char-counter ${jobDescription.length > 4500 ? 'warning' : ''}`}>
                                    {jobDescription.length.toLocaleString()} / 5,000
                                </span>
                            </div>
                        </div>

                        <div className='setup-form__divider' />

                        {/* Section 2: Your Profile (Tabbed Resume / Summary) */}
                        <div className='setup-section'>
                            <div className='setup-section__header'>
                                <span className='setup-section__icon setup-section__icon--purple'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                </span>
                                <h2>Your profile</h2>
                                <span className='setup-section__meta'>Recommended</span>
                            </div>

                            <p className='setup-section__hint'>
                                Add a r&eacute;sum&eacute; or a short summary for more relevant practice.
                            </p>

                            {/* Segmented Tab Switcher */}
                            <div className='profile-tabs' role='tablist' aria-label='Profile input method'>
                                <button
                                    type='button'
                                    role='tab'
                                    aria-selected={profileTab === 'resume'}
                                    className={`profile-tab ${profileTab === 'resume' ? 'profile-tab--active' : ''}`}
                                    onClick={() => setProfileTab('resume')}
                                >
                                    <span>Upload r&eacute;sum&eacute;</span>
                                    {selectedFile && <span className='profile-tab__dot' title='Resume attached' />}
                                </button>
                                <button
                                    type='button'
                                    role='tab'
                                    aria-selected={profileTab === 'summary'}
                                    className={`profile-tab ${profileTab === 'summary' ? 'profile-tab--active' : ''}`}
                                    onClick={() => setProfileTab('summary')}
                                >
                                    <span>Write summary</span>
                                    {selfDescription.trim() && <span className='profile-tab__dot' title='Summary entered' />}
                                </button>
                            </div>

                            {/* Tab Panels */}
                            <div className={profileTab === 'resume' ? 'profile-panel' : 'profile-panel--hidden'}>
                                {selectedFile ? (
                                    <div className='selected-file-card'>
                                        <div className='selected-file-info'>
                                            <span className='file-icon-wrap'>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                    <polyline points="14 2 14 8 20 8" />
                                                    <line x1="16" y1="13" x2="8" y2="13" />
                                                    <line x1="16" y1="17" x2="8" y2="17" />
                                                </svg>
                                            </span>
                                            <div>
                                                <p className='file-name'>{selectedFile.name}</p>
                                                <span className='file-size'>{formatFileSize(selectedFile.size)} &bull; Ready to analyze</span>
                                            </div>
                                        </div>
                                        <button
                                            type='button'
                                            className='file-remove-btn'
                                            onClick={handleRemoveFile}
                                            title="Remove attached resume"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18" />
                                                <line x1="6" y1="6" x2="18" y2="18" />
                                            </svg>
                                        </button>
                                    </div>
                                ) : (
                                    <label
                                        className={`setup-dropzone ${dragActive ? 'drag-active' : ''}`}
                                        htmlFor='resume-input'
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                    >
                                        <span className='setup-dropzone__icon'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                <polyline points="17 8 12 3 7 8" />
                                                <line x1="12" y1="3" x2="12" y2="15" />
                                            </svg>
                                        </span>
                                        <p className='setup-dropzone__title'>Choose a PDF or drop it here</p>
                                        <p className='setup-dropzone__subtitle'>PDF up to 3 MB</p>
                                    </label>
                                )}

                                <input
                                    ref={resumeInputRef}
                                    onChange={handleFileChange}
                                    hidden
                                    type='file'
                                    id='resume-input'
                                    name='resume'
                                    accept='.pdf'
                                />
                            </div>

                            {profileTab === 'summary' && (
                                <div className='profile-panel'>
                                    <textarea
                                        value={selfDescription}
                                        onChange={(e) => setSelfDescription(e.target.value)}
                                        id='selfDescription'
                                        name='selfDescription'
                                        className='setup-textarea setup-textarea--summary'
                                        placeholder="Highlight your years of experience, core tech stack, projects, and standout achievements..."
                                    />
                                </div>
                            )}
                        </div>

                        {/* Error Banner */}
                        {error && (
                            <div className='error-banner' role='alert'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                                <span>{error}</span>
                            </div>
                        )}

                        {/* Action Row */}
                        <div className='setup-actions'>
                            <span className='setup-actions__hint'>
                                <span className='setup-actions__dot' />
                                Powered by Gemini &bull; ~15&ndash;25s
                            </span>
                            <button
                                type='button'
                                onClick={handleGenerateReport}
                                className='generate-btn'
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
                                </svg>
                                Generate interview plan
                            </button>
                        </div>
                    </div>
                </section>

                {/* ── Recent Interview Plans ── */}
                {reports && reports.length > 0 && (
                    <section className='recent-reports'>
                        <div className='recent-reports__header'>
                            <h2>
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <polyline points="12 6 12 12 16 14" />
                                </svg>
                                Recent interview plans
                                <span className='reports-count'>{reports.length}</span>
                            </h2>
                        </div>

                        <div className='reports-grid'>
                            {reports.map((report) => {
                                const scoreClass =
                                    report.matchScore >= 80 ? 'score--high' :
                                    report.matchScore >= 60 ? 'score--mid' : 'score--low'

                                return (
                                    <div
                                        key={report._id}
                                        className='report-card'
                                        onClick={() => navigate(`/interview/${report._id}`)}
                                    >
                                        <div className='report-card__header'>
                                            <h3 className='report-card__title'>{report.title || 'Target Position Strategy'}</h3>
                                            <span className={`report-score-pill ${scoreClass}`}>
                                                {report.matchScore}%
                                            </span>
                                        </div>

                                        <div className='report-card__footer'>
                                            <span className='report-card__date'>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                                    <line x1="16" y1="2" x2="16" y2="6" />
                                                    <line x1="8" y1="2" x2="8" y2="6" />
                                                    <line x1="3" y1="10" x2="21" y2="10" />
                                                </svg>
                                                {new Date(report.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </span>
                                            <span className='report-card__arrow'>
                                                View plan &rarr;
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </section>
                )}
            </main>
        </div>
    )
}

export default Home
