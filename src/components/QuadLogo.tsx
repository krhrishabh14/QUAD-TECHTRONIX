import React, { useState, useEffect } from 'react';

interface QuadLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  glow?: boolean;
  /** Background the logo sits on. 'auto' follows the light/dark theme. */
  tone?: 'auto' | 'on-light' | 'on-dark';
  onClick?: () => void;
}

export const QuadLogo: React.FC<QuadLogoProps> = ({
  size = 'md',
  showText = false,
  className = '',
  glow = true,
  tone = 'auto',
  onClick,
}) => {
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    // Check if user uploaded a custom logo with background removed
    const saved = localStorage.getItem('quad_custom_logo');
    if (saved) {
      setCustomLogoUrl(saved);
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem('quad_custom_logo');
      setCustomLogoUrl(updated);
      setImgError(false);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('quad_logo_updated', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('quad_logo_updated', handleStorageChange);
    };
  }, []);

  const sizeMap = {
    sm: { box: 36, px: 'w-9 h-9', text: 'text-base' },
    md: { box: 48, px: 'w-12 h-12', text: 'text-lg' },
    lg: { box: 80, px: 'w-20 h-20', text: 'text-2xl' },
    xl: { box: 140, px: 'w-36 h-36', text: 'text-3xl' },
  };

  const toneMap = {
    auto: { frame: 'text-black dark:text-white', accent: 'dark:fill-[#E08A4E]' },
    'on-light': { frame: 'text-black', accent: '' },
    'on-dark': { frame: 'text-white', accent: 'fill-[#E08A4E]' },
  };

  const current = sizeMap[size];

  return (
    <div 
      className={`inline-flex items-center gap-3 ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className={`relative ${current.px} shrink-0 flex items-center justify-center`}>
        {glow && (
          <div 
            className="absolute inset-0 rounded-full bg-emerald-500/25 blur-md pointer-events-none -z-10"
            aria-hidden="true"
          />
        )}

        {customLogoUrl && !imgError ? (
          <img
            src={customLogoUrl}
            alt="Quad Techtronix Logo"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain drop-shadow-md select-none"
          />
        ) : (
          <svg
            viewBox="18 18 187 187"
            role="img"
            aria-label="Quad Techtronix Logo"
            className={`w-full h-full select-none ${toneMap[tone].frame}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M54 24H146C162.57 24 176 37.43 176 54V151.25L152 127.25V57C152 52.03 147.97 48 143 48H57C52.03 48 48 52.03 48 57V143C48 147.97 52.03 152 57 152H127.25L151.25 176H54C37.43 176 24 162.57 24 146V54C24 37.43 37.43 24 54 24Z"
            />
            <path
              fill="#B8612A"
              className={toneMap[tone].accent}
              fillRule="evenodd"
              d="M79 74H121C123.76 74 126 76.24 126 79V113.98L173.99 161.97C175.88 161.34 177.9 161 180 161C190.49 161 199 169.51 199 180C199 190.49 190.49 199 180 199C169.51 199 161 190.49 161 180C161 177.9 161.34 175.88 161.97 173.99L113.98 126H79C76.24 126 74 123.76 74 121V79C74 76.24 76.24 74 79 74ZM188 180C188 175.58 184.42 172 180 172C175.58 172 172 175.58 172 180C172 184.42 175.58 188 180 188C184.42 188 188 184.42 188 180Z"
            />
          </svg>
        )}
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold tracking-tight text-black dark:text-white ${current.text} leading-none`}>
            QUAD <span className="text-emerald-600 dark:text-emerald-400">TECHTRONIX</span>
          </span>
          <span className="text-[10px] tracking-wider uppercase text-emerald-700 dark:text-emerald-400 font-semibold mt-1 font-mono">
            BY QUAD ENGINEERS
          </span>
        </div>
      )}
    </div>
  );
};
