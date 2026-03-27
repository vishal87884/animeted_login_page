import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiArrowRight, FiGithub } from 'react-icons/fi'
import { FcGoogle } from 'react-icons/fc'
import FloatingParticles from './FloatingParticles'
import './AuthPage.css'

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [focusedField, setFocusedField] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })

  const toggleMode = () => {
    setIsLogin(!isLogin)
    setFormData({ name: '', email: '', password: '' })
    setFocusedField(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Trigger success animation
    const btn = e.target.querySelector('.submit-btn')
    btn.classList.add('success')
    setTimeout(() => btn.classList.remove('success'), 2000)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: 0.05, staggerDirection: -1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 12 }
    },
    exit: { opacity: 0, y: -20, scale: 0.9, transition: { duration: 0.2 } }
  }

  return (
    <div className="auth-wrapper">
      {/* Animated gradient background */}
      <div className="gradient-bg">
        <div className="gradient-orb orb-1" />
        <div className="gradient-orb orb-2" />
        <div className="gradient-orb orb-3" />
      </div>

      <FloatingParticles />

      {/* Glass card */}
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.2 }}
      >
        {/* Animated border glow */}
        <div className="card-glow" />

        {/* Header with animated toggle */}
        <div className="auth-header">
          <motion.div
            className="logo-container"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.div
              className="logo-ring"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            <span className="logo-icon">&#9830;</span>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.h1
              key={isLogin ? 'login' : 'signup'}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="auth-title"
            >
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={isLogin ? 'login-sub' : 'signup-sub'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="auth-subtitle"
            >
              {isLogin ? 'Sign in to continue your journey' : 'Start your amazing journey today'}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Toggle pills */}
        <div className="toggle-container">
          <motion.div
            className="toggle-slider"
            animate={{ x: isLogin ? 0 : '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          />
          <button
            className={`toggle-btn ${isLogin ? 'active' : ''}`}
            onClick={() => !isLogin && toggleMode()}
          >
            Login
          </button>
          <button
            className={`toggle-btn ${!isLogin ? 'active' : ''}`}
            onClick={() => isLogin && toggleMode()}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? 'login-form' : 'signup-form'}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="form-fields"
            >
              {/* Name field - signup only */}
              {!isLogin && (
                <motion.div variants={itemVariants} className="input-group">
                  <motion.div
                    className={`input-wrapper ${focusedField === 'name' ? 'focused' : ''} ${formData.name ? 'has-value' : ''}`}
                    whileTap={{ scale: 0.995 }}
                  >
                    <motion.span
                      className="input-icon"
                      animate={focusedField === 'name' ? { scale: 1.2, color: '#7c3aed' } : { scale: 1 }}
                    >
                      <FiUser />
                    </motion.span>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                    />
                    <motion.div
                      className="input-highlight"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: focusedField === 'name' ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                </motion.div>
              )}

              {/* Email field */}
              <motion.div variants={itemVariants} className="input-group">
                <motion.div
                  className={`input-wrapper ${focusedField === 'email' ? 'focused' : ''} ${formData.email ? 'has-value' : ''}`}
                  whileTap={{ scale: 0.995 }}
                >
                  <motion.span
                    className="input-icon"
                    animate={focusedField === 'email' ? { scale: 1.2, color: '#7c3aed' } : { scale: 1 }}
                  >
                    <FiMail />
                  </motion.span>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                  />
                  <motion.div
                    className="input-highlight"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: focusedField === 'email' ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </motion.div>

              {/* Password field */}
              <motion.div variants={itemVariants} className="input-group">
                <motion.div
                  className={`input-wrapper ${focusedField === 'password' ? 'focused' : ''} ${formData.password ? 'has-value' : ''}`}
                  whileTap={{ scale: 0.995 }}
                >
                  <motion.span
                    className="input-icon"
                    animate={focusedField === 'password' ? { scale: 1.2, color: '#7c3aed' } : { scale: 1 }}
                  >
                    <FiLock />
                  </motion.span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                  />
                  <motion.button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </motion.button>
                  <motion.div
                    className="input-highlight"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: focusedField === 'password' ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </motion.div>

              {/* Password strength bar - signup only */}
              {!isLogin && formData.password && (
                <motion.div
                  className="password-strength"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="strength-bars">
                    {[1, 2, 3, 4].map((level) => (
                      <motion.div
                        key={level}
                        className={`strength-bar ${formData.password.length >= level * 3 ? 'active' : ''}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: formData.password.length >= level * 3 ? 1 : 0 }}
                        transition={{ delay: level * 0.1, type: 'spring' }}
                      />
                    ))}
                  </div>
                  <span className="strength-text">
                    {formData.password.length < 4 ? 'Weak' : formData.password.length < 8 ? 'Fair' : formData.password.length < 12 ? 'Strong' : 'Very Strong'}
                  </span>
                </motion.div>
              )}

              {/* Forgot password - login only */}
              {isLogin && (
                <motion.div variants={itemVariants} className="forgot-password">
                  <motion.a
                    href="#"
                    whileHover={{ x: 3 }}
                    onClick={(e) => e.preventDefault()}
                  >
                    Forgot password?
                  </motion.a>
                </motion.div>
              )}

              {/* Submit button */}
              <motion.div variants={itemVariants}>
                <motion.button
                  type="submit"
                  className="submit-btn"
                  whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(124, 58, 237, 0.4)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="btn-text">
                    {isLogin ? 'Sign In' : 'Create Account'}
                  </span>
                  <motion.span
                    className="btn-icon"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <FiArrowRight />
                  </motion.span>
                  <div className="btn-shimmer" />
                </motion.button>
              </motion.div>

              {/* Divider */}
              <motion.div variants={itemVariants} className="divider">
                <span>or continue with</span>
              </motion.div>

              {/* Social buttons */}
              <motion.div variants={itemVariants} className="social-buttons">
                <motion.button
                  type="button"
                  className="social-btn"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FcGoogle size={20} />
                  <span>Google</span>
                </motion.button>
                <motion.button
                  type="button"
                  className="social-btn"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiGithub size={20} />
                  <span>GitHub</span>
                </motion.button>
              </motion.div>

              {/* Bottom toggle */}
              <motion.p variants={itemVariants} className="auth-toggle-text">
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <motion.button
                  type="button"
                  className="toggle-link"
                  onClick={toggleMode}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </motion.button>
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </form>
      </motion.div>
    </div>
  )
}

export default AuthPage
