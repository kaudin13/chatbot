import { motion } from 'motion/react';

export function WolfAvatar({ className = "", animated = true }: { className?: string; animated?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Wolf Head */}
      <motion.g
        animate={animated ? {
          y: [0, -3, 0],
        } : {}}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Head Base */}
        <ellipse cx="100" cy="100" rx="55" ry="60" fill="#4A5568" />
        
        {/* Ears */}
        <motion.path
          d="M 70 60 Q 60 35 75 40 Q 70 50 70 60 Z"
          fill="#4A5568"
          animate={animated ? {
            rotate: [-2, 2, -2],
          } : {}}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ originX: '70px', originY: '60px' }}
        />
        <motion.path
          d="M 130 60 Q 140 35 125 40 Q 130 50 130 60 Z"
          fill="#4A5568"
          animate={animated ? {
            rotate: [2, -2, 2],
          } : {}}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.2
          }}
          style={{ originX: '130px', originY: '60px' }}
        />
        
        {/* Inner Ears */}
        <ellipse cx="75" cy="55" rx="6" ry="10" fill="#EAB308" opacity="0.6" />
        <ellipse cx="125" cy="55" rx="6" ry="10" fill="#EAB308" opacity="0.6" />
        
        {/* Snout */}
        <ellipse cx="100" cy="115" rx="35" ry="30" fill="#718096" />
        <ellipse cx="100" cy="125" rx="28" ry="22" fill="#E2E8F0" />
        
        {/* Nose */}
        <ellipse cx="100" cy="120" rx="8" ry="6" fill="#2D3748" />
        
        {/* Eyes */}
        <motion.g
          animate={animated ? {
            scaleY: [1, 0.1, 1],
          } : {}}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        >
          <ellipse cx="85" cy="90" rx="8" ry="12" fill="#2D3748" />
          <ellipse cx="115" cy="90" rx="8" ry="12" fill="#2D3748" />
        </motion.g>
        
        {/* Eye Shine */}
        <ellipse cx="87" cy="87" rx="3" ry="4" fill="white" opacity="0.8" />
        <ellipse cx="117" cy="87" rx="3" ry="4" fill="white" opacity="0.8" />
        
        {/* Friendly Smile */}
        <motion.path
          d="M 85 130 Q 100 138 115 130"
          stroke="#2D3748"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          animate={animated ? {
            d: [
              "M 85 130 Q 100 138 115 130",
              "M 85 130 Q 100 140 115 130",
              "M 85 130 Q 100 138 115 130"
            ],
          } : {}}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Cheek Spots */}
        <circle cx="70" cy="105" r="4" fill="#EAB308" opacity="0.4" />
        <circle cx="130" cy="105" r="4" fill="#EAB308" opacity="0.4" />
        
        {/* Whisker Dots */}
        <circle cx="60" cy="110" r="1.5" fill="#2D3748" />
        <circle cx="60" cy="115" r="1.5" fill="#2D3748" />
        <circle cx="140" cy="110" r="1.5" fill="#2D3748" />
        <circle cx="140" cy="115" r="1.5" fill="#2D3748" />
      </motion.g>
    </svg>
  );
}
