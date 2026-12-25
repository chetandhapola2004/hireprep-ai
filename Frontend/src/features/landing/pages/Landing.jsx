import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../auth/hooks/useAuth'
import '../landing.css'

const CAPABILITIES = [
    {
        label: 'PDF Resume Parsing',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
        )
    },
    {
        label: 'AI Match Scoring',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
        )
    },
    {
        label: 'Technical Q&A',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        )
    },
    {
        label: 'STAR Behavioral',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        )
    },
    {
        label: 'Daily Prep Roadmap',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
        )
    }
]

const FEATURES = [
    {
        title: 'Calibrated Match Score',
        description: 'Get an objective 0–100 alignment score comparing your resume experience and tech stack against the exact job description.',
        accent: 'pink',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </svg>
        )
    },
    {
        title: 'Deep Technical Questions',
        description: 'Practice seniority-appropriate architecture, internals, and trade-off questions with interviewer intent and model answers.',
        accent: 'purple',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        )
    },
    {
        title: 'STAR Behavioral Guidance',
        description: 'Prepare compelling answers for leadership, conflict, and collaboration rounds structured around Situation, Task, Action, and Result.',
        accent: 'blue',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        )
    },
    {
        title: 'Skill Gaps & Roadmap',
        description: 'Pinpoint missing skills by severity and follow an interactive day-by-day checklist tailored to close gaps before interview day.',
        accent: 'emerald',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
        )
    }
]

const STEPS = [
    {
        number: '01',
        title: 'Upload Your Resume & JD',
        description: 'Drop in your PDF resume (or a quick summary) alongside the job description you are targeting.'
    },
    {
        number: '02',
        title: 'AI Analyzes Role Alignment',
        description: 'Google Gemini evaluates your strengths, flags skill gaps, and tailors realistic technical and behavioral scenarios.'
    },
    {
        number: '03',
        title: 'Practice & Walk In Ready',
        description: 'Review model answers, check off your daily preparation roadmap, and save every report in your dashboard.'
    }
]

const Landing = () => {
    const { user, handleLogout } = useAuth()
    const navigate = useNavigate()
    const [activeLink, setActiveLink] = useState('home')

    const scrollToSection = (sectionId) => {
        setActiveLink(sectionId)
        const target = document.getElementById(sectionId)
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    const handleLogoutClick = async () => {
        await handleLogout()
        navigate('/')
    }

    const primaryCtaTarget = user ? '/dashboard' : '/register'

    return (
        <div className='landing-page'>
            {/* ── Top Navbar ── */}
            <header className='landing-navbar' id='home'>
                <div className='landing-navbar__inner'>
                    <Link
                        to='/'
                        className='landing-brand'
                        onClick={() => scrollToSection('home')}
                    >
                        <span className='landing-brand__text'>
                            <span className='landing-brand__accent'>Hire</span>
                            <span className='landing-brand__main'>Prep</span>
                        </span>
                        <span className='landing-brand__tag'>AI</span>
                    </Link>

                    <div className='landing-nav-group'>
                        <nav className='landing-nav-links' aria-label='Primary navigation'>
                            <button
                                type='button'
                                className={`landing-nav-link ${activeLink === 'home' ? 'landing-nav-link--active' : ''}`}
                                onClick={() => scrollToSection('home')}
                            >
                                Home
                            </button>
                            <button
                                type='button'
                                className={`landing-nav-link ${activeLink === 'features' ? 'landing-nav-link--active' : ''}`}
                                onClick={() => scrollToSection('features')}
                            >
                                Features
                            </button>
                            <button
                                type='button'
                                className={`landing-nav-link ${activeLink === 'how-it-works' ? 'landing-nav-link--active' : ''}`}
                                onClick={() => scrollToSection('how-it-works')}
                            >
                                About Us
                            </button>
                        </nav>

                        <div className='landing-auth-actions'>
                            {user ? (
                                <>
                                    <Link to='/dashboard' className='landing-btn landing-btn--primary'>
                                        Open App
                                    </Link>
                                    <button
                                        type='button'
                                        onClick={handleLogoutClick}
                                        className='landing-btn landing-btn--dark'
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to='/login' className='landing-btn landing-btn--primary'>
                                        Sign in
                                    </Link>
                                    <Link to='/register' className='landing-btn landing-btn--dark'>
                                        Sign up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* ── Hero Section (matches reference layout) ── */}
            <section className='landing-hero'>
                <div className='landing-hero__grid'>
                    {/* Left Copy Column */}
                    <div className='landing-hero__content'>
                        <h1 className='landing-hero__title'>
                            We Analyze your
                            <br />
                            <span className='highlight'>Resume</span> in
                            <br />
                            Seconds!
                        </h1>

                        <p className='landing-hero__subtitle'>
                            Upload your resume and target job description to get an objective match score,
                            tailored technical &amp; STAR behavioral questions, skill gap analysis, and a
                            focused daily prep roadmap.
                        </p>

                        <div className='landing-hero__cta-row'>
                            <Link to={primaryCtaTarget} className='landing-hero__cta'>
                                {user ? 'Go to Dashboard' : 'Get your CV Report'}
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </Link>
                        </div>
                    </div>

                    {/* Right Illustration Column */}
                    <div className='landing-hero__visual' aria-hidden='true'>
                        <div className='cv-glow-ring cv-glow-ring--outer' />
                        <div className='cv-glow-ring cv-glow-ring--inner' />

                        <div className='cv-illustration'>
                            <svg
                                viewBox='0 0 360 320'
                                fill='none'
                                xmlns='http://www.w3.org/2000/svg'
                                className='cv-illustration__svg'
                            >
                                <defs>
                                    <linearGradient id='folderBackGrad' x1='45' y1='110' x2='315' y2='290' gradientUnits='userSpaceOnUse'>
                                        <stop offset='0%' stopColor='#c026d3' />
                                        <stop offset='100%' stopColor='#6d28d9' />
                                    </linearGradient>
                                    <linearGradient id='folderFrontGrad' x1='52' y1='128' x2='310' y2='292' gradientUnits='userSpaceOnUse'>
                                        <stop offset='0%' stopColor='#ff2d78' />
                                        <stop offset='52%' stopColor='#ec4899' />
                                        <stop offset='100%' stopColor='#8b5cf6' />
                                    </linearGradient>
                                    <linearGradient id='folderSheen' x1='180' y1='130' x2='180' y2='290' gradientUnits='userSpaceOnUse'>
                                        <stop offset='0%' stopColor='rgba(255,255,255,0.28)' />
                                        <stop offset='35%' stopColor='rgba(255,255,255,0.04)' />
                                        <stop offset='100%' stopColor='rgba(0,0,0,0.12)' />
                                    </linearGradient>
                                    <linearGradient id='paperGrad' x1='92' y1='32' x2='265' y2='200' gradientUnits='userSpaceOnUse'>
                                        <stop offset='0%' stopColor='#ffffff' />
                                        <stop offset='100%' stopColor='#e2e8f0' />
                                    </linearGradient>
                                    <linearGradient id='avatarBgGrad' x1='106' y1='56' x2='156' y2='112' gradientUnits='userSpaceOnUse'>
                                        <stop offset='0%' stopColor='#f1f5f9' />
                                        <stop offset='100%' stopColor='#cbd5e1' />
                                    </linearGradient>
                                    <filter id='folderShadow' x='12' y='110' width='336' height='210' filterUnits='userSpaceOnUse' colorInterpolationFilters='sRGB'>
                                        <feDropShadow dx='0' dy='22' stdDeviation='18' floodColor='#ff2d78' floodOpacity='0.28' />
                                    </filter>
                                    <filter id='paperShadow' x='58' y='18' width='244' height='196' filterUnits='userSpaceOnUse' colorInterpolationFilters='sRGB'>
                                        <feDropShadow dx='0' dy='10' stdDeviation='10' floodColor='#090d16' floodOpacity='0.35' />
                                    </filter>
                                </defs>

                                {/* Back Folder Lip */}
                                <path
                                    d='M68 122C68 110.954 76.954 102 88 102H150C158 102 165 106.5 169 113L175 122H276C287.046 122 296 130.954 296 142V264C296 276.15 286.15 286 274 286H86C73.85 286 64 276.15 64 264V122H68Z'
                                    fill='url(#folderBackGrad)'
                                    opacity='0.9'
                                />

                                {/* Stacked Back Paper (left tilt) */}
                                <g transform='rotate(-5 180 120)' opacity='0.82'>
                                    <rect x='84' y='34' width='186' height='162' rx='10' fill='#cbd5e1' />
                                </g>

                                {/* Stacked Back Paper (right tilt) */}
                                <g transform='rotate(3.5 180 120)' opacity='0.9'>
                                    <rect x='90' y='32' width='186' height='162' rx='10' fill='#e2e8f0' />
                                </g>

                                {/* Front Main Resume Sheet */}
                                <g filter='url(#paperShadow)'>
                                    <rect x='86' y='28' width='192' height='168' rx='12' fill='url(#paperGrad)' />

                                    {/* Avatar Card */}
                                    <rect x='104' y='46' width='56' height='62' rx='8' fill='url(#avatarBgGrad)' />
                                    {/* Shoulders / Suit */}
                                    <path d='M110 108C110 94 119 88 132 88C145 88 154 94 154 108H110Z' fill='#1e293b' />
                                    {/* Tie / Shirt V */}
                                    <path d='M127 89H137L134 103L132 106L130 103L127 89Z' fill='#f8fafc' />
                                    <path d='M131 92H133L134 102L132 105L130 102L131 92Z' fill='#ff2d78' />
                                    {/* Neck & Head */}
                                    <rect x='128' y='81' width='8' height='9' rx='3' fill='#eab38d' />
                                    <circle cx='132' cy='70' r='13' fill='#f2c4a0' />
                                    {/* Hair */}
                                    <path d='M119 69C119 59.5 125 55 132.5 55C140.5 55 145.5 60 145 68C142 63 137 61 131.5 61C126.5 61 122 64 119 69Z' fill='#334155' />

                                    {/* Resume Text Lines */}
                                    <rect x='174' y='52' width='80' height='8' rx='4' fill='#cbd5e1' />
                                    <rect x='174' y='68' width='64' height='6' rx='3' fill='#e2e8f0' />
                                    <rect x='174' y='81' width='86' height='6' rx='3' fill='#e2e8f0' />
                                    <rect x='174' y='94' width='52' height='6' rx='3' fill='#e2e8f0' />

                                    <rect x='104' y='122' width='156' height='6' rx='3' fill='#e2e8f0' />
                                    <rect x='104' y='136' width='132' height='6' rx='3' fill='#e2e8f0' />
                                </g>

                                {/* Match Score Floating Pill */}
                                <g transform='translate(226, 14)'>
                                    <rect width='88' height='36' rx='18' fill='#0f172a' stroke='rgba(16, 185, 129, 0.5)' strokeWidth='1.5' />
                                    <circle cx='18' cy='18' r='5' fill='#10b981' />
                                    <text x='30' y='23' fill='#f8fafc' fontFamily='Plus Jakarta Sans, sans-serif' fontSize='13' fontWeight='800'>
                                        92% Fit
                                    </text>
                                </g>

                                {/* Front Folder Body */}
                                <g filter='url(#folderShadow)'>
                                    <path
                                        d='M56 154C56 141.85 65.85 132 78 132H144C151.5 132 158.5 136 162.5 142.5L168 151H282C294.15 151 304 160.85 304 173V262C304 277.464 291.464 290 276 290H84C68.536 290 56 277.464 56 262V154Z'
                                        fill='url(#folderFrontGrad)'
                                    />
                                    <path
                                        d='M56 154C56 141.85 65.85 132 78 132H144C151.5 132 158.5 136 162.5 142.5L168 151H282C294.15 151 304 160.85 304 173V262C304 277.464 291.464 290 276 290H84C68.536 290 56 277.464 56 262V154Z'
                                        fill='url(#folderSheen)'
                                    />
                                    {/* Subtle Top Rim Highlight */}
                                    <path
                                        d='M78 133H144C151.1 133 157.8 136.8 161.6 143L167.2 152H282C293.6 152 303 161.4 303 173'
                                        stroke='rgba(255,255,255,0.4)'
                                        strokeWidth='1.5'
                                        fill='none'
                                    />
                                    <text
                                        x='180'
                                        y='244'
                                        textAnchor='middle'
                                        fill='#ffffff'
                                        fontFamily='Plus Jakarta Sans, sans-serif'
                                        fontSize='86'
                                        fontWeight='800'
                                        letterSpacing='-0.03em'
                                    >
                                        CV
                                    </text>
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Centered Scroll-Down Circle Button */}
                <button
                    type='button'
                    className='landing-scroll-btn'
                    aria-label='Scroll to features'
                    onClick={() => scrollToSection('features')}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <polyline points="19 12 12 19 5 12" />
                    </svg>
                </button>

                {/* Bottom Horizontal Capability Strip (mirrors logo bar) */}
                <div className='landing-capabilities'>
                    {CAPABILITIES.map((item) => (
                        <div key={item.label} className='landing-capability'>
                            <span className='landing-capability__icon'>{item.icon}</span>
                            <span className='landing-capability__label'>{item.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Features Section ── */}
            <section className='landing-section' id='features'>
                <div className='landing-section__header'>
                    <span className='landing-eyebrow'>Core Features</span>
                    <h2>Everything you need to crack your next interview</h2>
                    <p>Built on Google Gemini with structured evaluation schemas for realistic, actionable guidance.</p>
                </div>

                <div className='landing-features-grid'>
                    {FEATURES.map((feat) => (
                        <article key={feat.title} className='landing-feature-card'>
                            <div className={`landing-feature-card__icon landing-feature-card__icon--${feat.accent}`}>
                                {feat.icon}
                            </div>
                            <h3>{feat.title}</h3>
                            <p>{feat.description}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* ── How It Works / About Section ── */}
            <section className='landing-section' id='how-it-works'>
                <div className='landing-section__header'>
                    <span className='landing-eyebrow'>How It Works</span>
                    <h2>From resume upload to interview ready in 3 steps</h2>
                    <p>HirePrep turns static job descriptions into a tailored preparation strategy in under 30 seconds.</p>
                </div>

                <div className='landing-steps-grid'>
                    {STEPS.map((step) => (
                        <div key={step.number} className='landing-step-card'>
                            <span className='landing-step-card__num'>{step.number}</span>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>

                <div className='landing-cta-banner'>
                    <div className='landing-cta-banner__copy'>
                        <h2>Ready to analyze your resume?</h2>
                        <p>Create a free account or sign in to generate your personalized interview strategy.</p>
                    </div>
                    <div className='landing-cta-banner__actions'>
                        {user ? (
                            <Link to='/dashboard' className='landing-btn landing-btn--primary landing-btn--lg'>
                                Open Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link to='/register' className='landing-btn landing-btn--primary landing-btn--lg'>
                                    Create Free Account
                                </Link>
                                <Link to='/login' className='landing-btn landing-btn--dark landing-btn--lg'>
                                    Sign in
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* ── Footer ── */}
            <footer className='landing-footer'>
                <div className='landing-footer__inner'>
                    <span className='landing-brand__text landing-brand__text--sm'>
                        <span className='landing-brand__accent'>Hire</span>
                        <span className='landing-brand__main'>Prep</span>
                    </span>
                    <div className='landing-footer__links'>
                        <button type='button' onClick={() => scrollToSection('home')}>Home</button>
                        <span>&bull;</span>
                        <button type='button' onClick={() => scrollToSection('features')}>Features</button>
                        <span>&bull;</span>
                        <button type='button' onClick={() => scrollToSection('how-it-works')}>About Us</button>
                    </div>
                    <span className='landing-footer__meta'>Powered by Google Gemini</span>
                </div>
            </footer>
        </div>
    )
}

export default Landing
