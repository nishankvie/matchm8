/**
 * Button Component
 * 
 * Reusable button with multiple variants:
 * - primary: Main CTA button (purple)
 * - secondary: Secondary actions (gray)
 * - accent: Highlight actions (orange)
 * - outline: Bordered button
 * - ghost: Text-only button
 * 
 * Supports sizes: sm, md, lg
 * Includes loading state and icon support
 */
import { forwardRef } from 'react'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-600 active:bg-primary-700 focus-visible:ring-primary',
  secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 active:bg-gray-300 focus-visible:ring-gray-400',
  accent: 'bg-accent text-white hover:bg-accent-600 active:bg-accent-700 focus-visible:ring-accent',
  outline: 'border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white focus-visible:ring-primary',
  ghost: 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'left',
  type = 'button',
  ...props
}, ref) => {
  const baseClasses = `
    inline-flex items-center justify-center gap-2 
    font-medium rounded-md transition-all duration-200
    focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `
  
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <svg 
            className="animate-spin h-5 w-5" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle 
              className="opacity-25" 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              strokeWidth="4"
            />
            <path 
              className="opacity-75" 
              fill="currentColor" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Loading...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-5 h-5" aria-hidden="true" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="w-5 h-5" aria-hidden="true" />}
        </>
      )}
    </button>
  )
})

Button.displayName = 'Button'

export default Button


