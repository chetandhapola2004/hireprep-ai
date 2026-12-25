import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.css"
import { useAuth } from '../hooks/useAuth'

const Login = () => {
    const { handleLogin } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSubmitting(true)

        try {
            const result = await handleLogin({ email, password })
            if (result.success) {
                navigate('/dashboard')
            } else {
                setError(result.message || "Failed to log in. Please verify your credentials.")
            }
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <main className='auth-page'>
            {/* ── Left Editorial Form Column ── */}
            <section className="auth-left">
                <Link to="/" className="auth-page-brand">
                    <span className="auth-page-brand__icon" aria-label="HirePrep Logo">
                        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5z" />
                            <path d="M2 17l10 5 10-5" />
                            <path d="M2 12l10 5 10-5" />
                        </svg>
                    </span>
                    <span className="auth-page-brand__title">
                        <span className="auth-page-brand__accent">Hire</span>Prep
                    </span>
                    <span className="auth-page-brand__tag">AI</span>
                </Link>

                <div className="auth-main-stack">
                    <div className="auth-greeting">
                        <h1>Welcome back!</h1>
                        <p>Pick up right where you left off with your interview reports.</p>
                    </div>

                    <div className="auth-card">
                        <h2 className="auth-card__title">Sign in to HirePrep</h2>

                        <form className="auth-form" onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label htmlFor="email">Email address</label>
                                <input
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}
                                    type="email"
                                    id="email"
                                    name='email'
                                    placeholder='alex@example.com'
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    onChange={(e) => setPassword(e.target.value)}
                                    value={password}
                                    type="password"
                                    id="password"
                                    name='password'
                                    placeholder='Enter your password'
                                    required
                                />
                            </div>

                            {error && (
                                <div className="error-text" role="alert">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="8" x2="12" y2="12" />
                                        <line x1="12" y1="16" x2="12.01" y2="16" />
                                    </svg>
                                    <span>{error}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                className='auth-submit-btn'
                                disabled={submitting}
                            >
                                {submitting ? "Signing in..." : "Continue to HirePrep"}
                            </button>
                        </form>

                        <div className="auth-card__footer">
                            <span className="auth-footer">
                                Don&apos;t have an account? <Link to="/register">Sign up</Link>
                            </span>
                            <Link to="/" className="auth-back-pill">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="19" y1="12" x2="5" y2="12" />
                                    <polyline points="12 19 5 12 12 5" />
                                </svg>
                                Home
                            </Link>
                        </div>
                    </div>
                </div>

                <span className="auth-left-meta">HirePrep AI &bull; Resume Analysis &amp; Interview Prep</span>
            </section>

            {/* ── Right Organic Scalloped Illustration Panel ── */}
            <aside className="auth-visual" aria-hidden="true">
                <svg
                    className="auth-visual__wave"
                    viewBox="0 0 140 900"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M0 0H118C52 58 34 118 82 184C18 242 22 332 74 398C6 474 26 574 68 650C12 728 38 826 106 900H0V0Z"
                        fill="#090d16"
                    />
                </svg>
                <img
                    src="/auth-illustration.jpg"
                    alt=""
                    className="auth-visual__img"
                />
                <div className="auth-visual__badge">
                    <span className="auth-visual__badge-dot" />
                    AI Resume Review &bull; Ready in seconds
                </div>
            </aside>
        </main>
    )
}

export default Login
