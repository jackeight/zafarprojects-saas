import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export default function AuthPage({ mode }) {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  const isLogin = mode === 'login'

  return (
    <div className="auth-page">
      <div className="auth-card glass-card">
        <h2>{isLogin ? 'Welcome Back' : 'Create Your Account'}</h2>
        <p>{isLogin ? 'Login to continue generating content.' : 'Start building content with AI in minutes.'}</p>

        <form
          className="form-grid"
          onSubmit={(event) => {
            event.preventDefault()
            navigate('/dashboard')
          }}
        >
          {!isLogin ? (
            <>
              <label className="field-label">Full Name</label>
              <input aria-label="Full Name" className="input" placeholder="Full Name" required />
            </>
          ) : null}
          <label className="field-label">Email Address</label>
          <input aria-label="Email Address" className="input" type="email" placeholder="Email Address" required />
          <label className="field-label">Password</label>
          <div className="password-row">
            <input aria-label="Password" className="input" type={showPassword ? 'text' : 'password'} placeholder="Password" required />
            <button
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="icon-btn"
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <button className="primary-btn form-btn" type="submit">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <button className="ghost-btn social-btn" type="button">
          Continue with Google
        </button>

        <p className="auth-switch">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <Link to={isLogin ? '/signup' : '/login'}>{isLogin ? 'Sign up' : 'Login'}</Link>
        </p>
      </div>
    </div>
  )
}
