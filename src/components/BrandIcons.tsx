export function GmailLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#FFFFFF" />
      <path d="M10 35V19L24 29L38 19V35H32V26.5L24 32.5L16 26.5V35H10Z" fill="#EA4335" />
      <path d="M10 19V15.5C10 13.57 12.16 12.42 13.76 13.5L24 20.4L34.24 13.5C35.84 12.42 38 13.57 38 15.5V19L24 29L10 19Z" fill="#4285F4" />
      <path d="M10 19L16 23.25V35H10V19Z" fill="#34A853" />
      <path d="M38 19L32 23.25V35H38V19Z" fill="#FBBC05" />
      <path d="M32 23.25L38 19V15.5C38 13.57 35.84 12.42 34.24 13.5L24 20.4V29L32 23.25Z" fill="#EA4335" />
      <path d="M16 23.25L10 19V15.5C10 13.57 12.16 12.42 13.76 13.5L24 20.4V29L16 23.25Z" fill="#C5221F" />
    </svg>
  );
}

export function WhatsAppLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#25D366" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24 9.5C15.99 9.5 9.5 15.99 9.5 24C9.5 26.86 10.33 29.53 11.77 31.78L9.8 38.5L16.72 36.58C18.88 37.8 21.36 38.5 24 38.5C32.01 38.5 38.5 32.01 38.5 24C38.5 15.99 32.01 9.5 24 9.5ZM31.42 29.88C31.1 30.78 29.58 31.59 28.83 31.71C28.17 31.81 27.32 31.86 26.38 31.56C25.81 31.38 25.08 31.14 24.16 30.74C20.26 29.06 17.71 25.12 17.52 24.86C17.32 24.6 15.94 22.76 15.94 20.86C15.94 18.96 16.93 18.02 17.29 17.63C17.64 17.24 18.06 17.14 18.31 17.14C18.57 17.14 18.82 17.15 19.05 17.16C19.29 17.17 19.6 17.07 19.91 17.81C20.23 18.58 21 20.48 21.09 20.68C21.19 20.87 21.25 21.1 21.12 21.35C20.99 21.61 20.93 21.77 20.74 21.99C20.54 22.22 20.33 22.5 20.16 22.68C19.96 22.87 19.76 23.08 19.99 23.47C20.21 23.86 21 25.13 22.15 26.16C23.64 27.49 24.89 27.9 25.28 28.09C25.67 28.29 25.9 28.25 26.13 28C26.35 27.74 27.1 26.87 27.35 26.48C27.61 26.1 27.87 26.16 28.22 26.29C28.58 26.42 30.48 27.35 30.87 27.55C31.26 27.74 31.52 27.84 31.61 28C31.71 28.16 31.71 28.97 31.42 29.88Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function LinkedInLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#0A66C2" />
      <circle cx="15" cy="14.5" r="2.7" fill="#FFFFFF" />
      <rect x="12.6" y="19.5" width="4.8" height="16" rx="0.8" fill="#FFFFFF" />
      <path
        d="M21.5 19.5H26.1V21.7H26.2C26.84 20.5 28.4 19.2 30.72 19.2C35.56 19.2 36.45 22.38 36.45 26.52V35.5H31.65V27.54C31.65 25.64 31.61 23.2 29.01 23.2C26.37 23.2 25.97 25.26 25.97 27.4V35.5H21.5V19.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function InstagramLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="igLogoGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill="url(#igLogoGrad)" />
      <rect x="11" y="11" width="26" height="26" rx="7.5" stroke="#FFFFFF" strokeWidth="2.8" />
      <circle cx="24" cy="24" r="6.2" stroke="#FFFFFF" strokeWidth="2.8" />
      <circle cx="31.8" cy="16.2" r="1.7" fill="#FFFFFF" />
    </svg>
  );
}

export function TikTokLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#0F0F14" />
      <path
        d="M32.4 17.1C30.4 15.8 29.2 13.7 29 11.4H25.2V28.7C25.2 31.1 23.3 33 20.9 33C18.5 33 16.6 31.1 16.6 28.7C16.6 26.3 18.5 24.4 20.9 24.4C21.3 24.4 21.7 24.5 22.1 24.6V20.7C21.7 20.6 21.3 20.6 20.9 20.6C16.4 20.6 12.8 24.2 12.8 28.7C12.8 33.2 16.4 36.8 20.9 36.8C25.4 36.8 29 33.2 29 28.7V19.6C30.6 20.7 32.5 21.4 34.5 21.4V17.6C33.8 17.6 33.1 17.4 32.4 17.1Z"
        fill="#25F4EE"
        transform="translate(-1, -1)"
      />
      <path
        d="M32.4 17.1C30.4 15.8 29.2 13.7 29 11.4H25.2V28.7C25.2 31.1 23.3 33 20.9 33C18.5 33 16.6 31.1 16.6 28.7C16.6 26.3 18.5 24.4 20.9 24.4C21.3 24.4 21.7 24.5 22.1 24.6V20.7C21.7 20.6 21.3 20.6 20.9 20.6C16.4 20.6 12.8 24.2 12.8 28.7C12.8 33.2 16.4 36.8 20.9 36.8C25.4 36.8 29 33.2 29 28.7V19.6C30.6 20.7 32.5 21.4 34.5 21.4V17.6C33.8 17.6 33.1 17.4 32.4 17.1Z"
        fill="#FE2C55"
        transform="translate(1, 1)"
      />
      <path
        d="M32.4 17.1C30.4 15.8 29.2 13.7 29 11.4H25.2V28.7C25.2 31.1 23.3 33 20.9 33C18.5 33 16.6 31.1 16.6 28.7C16.6 26.3 18.5 24.4 20.9 24.4C21.3 24.4 21.7 24.5 22.1 24.6V20.7C21.7 20.6 21.3 20.6 20.9 20.6C16.4 20.6 12.8 24.2 12.8 28.7C12.8 33.2 16.4 36.8 20.9 36.8C25.4 36.8 29 33.2 29 28.7V19.6C30.6 20.7 32.5 21.4 34.5 21.4V17.6C33.8 17.6 33.1 17.4 32.4 17.1Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FacebookLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#1877F2" />
      <path
        d="M26.5 39V26.5H30.7L31.3 21.7H26.5V18.6C26.5 17.2 26.9 16.2 28.9 16.2H31.5V11.9C31 11.8 29.4 11.7 27.6 11.7C23.8 11.7 21.2 14 21.2 18.3V21.7H17V26.5H21.2V39H26.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
