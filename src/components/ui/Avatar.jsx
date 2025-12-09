/**
 * Avatar Component
 * 
 * Displays user profile images with fallback to initials.
 * Supports verification badge and online status indicator.
 * 
 * Sizes: xs, sm, md, lg, xl, 2xl
 */

const sizes = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-16 h-16 text-base',
  xl: 'w-24 h-24 text-xl',
  '2xl': 'w-32 h-32 text-2xl',
}

const statusSizes = {
  xs: 'w-2 h-2',
  sm: 'w-2.5 h-2.5',
  md: 'w-3 h-3',
  lg: 'w-4 h-4',
  xl: 'w-5 h-5',
  '2xl': 'w-6 h-6',
}

function Avatar({
  src,
  alt,
  name,
  size = 'md',
  verified = false,
  online = false,
  className = '',
}) {
  // Generate initials from name
  const initials = name
    ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'
  
  return (
    <div className={`relative inline-block ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt || name || 'User avatar'}
          className={`${sizes[size]} rounded-full object-cover bg-gray-200`}
          loading="lazy"
        />
      ) : (
        <div 
          className={`${sizes[size]} rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold`}
          aria-label={alt || name || 'User avatar'}
        >
          {initials}
        </div>
      )}
      
      {/* Verification badge */}
      {verified && (
        <span 
          className="absolute -bottom-0.5 -right-0.5 bg-primary text-white rounded-full p-0.5"
          title="Verified user"
        >
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path 
              fillRule="evenodd" 
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
              clipRule="evenodd" 
            />
          </svg>
        </span>
      )}
      
      {/* Online status indicator */}
      {online && (
        <span 
          className={`absolute bottom-0 right-0 ${statusSizes[size]} bg-green-500 border-2 border-white rounded-full`}
          title="Online"
          aria-label="Online"
        />
      )}
    </div>
  )
}

// Avatar Group for showing multiple avatars
export function AvatarGroup({ users, max = 4, size = 'md' }) {
  const visibleUsers = users.slice(0, max)
  const remainingCount = users.length - max
  
  return (
    <div className="flex -space-x-2" role="group" aria-label={`${users.length} users`}>
      {visibleUsers.map((user, index) => (
        <div 
          key={user.id} 
          className="relative ring-2 ring-white rounded-full"
          style={{ zIndex: visibleUsers.length - index }}
        >
          <Avatar
            src={user.avatar}
            name={user.name}
            size={size}
          />
        </div>
      ))}
      {remainingCount > 0 && (
        <div 
          className={`${sizes[size]} rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-medium ring-2 ring-white`}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  )
}

export default Avatar


