'use client'
import { useState } from 'react'

export default function ServiceCard({ icon, title, description, features = [] }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className="bg-white border border-neutral-200 rounded-2xl p-8 group relative hover:border-blue-500 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 shadow-md"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Icon */}
      <div className="mb-6">
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
          <div className="text-white text-2xl">
            {icon}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-neutral-900 group-hover:text-blue-600 transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-neutral-700 leading-relaxed">
          {description}
        </p>

        {/* Features List */}
        {features.length > 0 && (
          <ul className={`space-y-2 transition-all duration-300 ${
            isHovered ? 'opacity-100 max-h-96' : 'opacity-70 max-h-0 overflow-hidden'
          }`}>
            {features.map((feature, index) => (
              <li 
                key={index}
                className="flex items-center text-sm text-neutral-600"
                style={{ 
                  animationDelay: isHovered ? `${index * 100}ms` : '0ms' 
                }}
              >
                <svg 
                  className="w-4 h-4 text-blue-400 mr-3 flex-shrink-0" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M5 13l4 4L19 7" 
                  />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Hover effect overlay */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 transition-opacity duration-300 ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`}></div>
    </div>
  )
}
