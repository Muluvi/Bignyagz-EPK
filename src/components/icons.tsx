import type { SVGProps } from 'react';

export function SpotifyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
      <path d="M7.5 15.5s1.5-1 4.5-1 4.5 1 4.5 1" />
      <path d="M8 12.5s1.5-1 4-1 4 1 4 1" />
      <path d="M8.5 9.5s1.5-1 3.5-1 3.5 1 3.5 1" />
    </svg>
  );
}

export function AppleMusicIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
      <path d="M15.5 8.5s-.5 3-3.5 3-3.5-3-3.5-3" />
      <path d="M8.5 15.5V8.5" />
      <path d="M15.5 15.5V8.5" />
      <path d="M12 15.5v-7" />
    </svg>
  );
}

export function SoundcloudIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 14.5A5.5 5.5 0 0 1 9.5 9H19a5 5 0 0 1 0 10h-2" />
        <path d="M4.5 14H19" />
        <path d="M7 11v3.5" />
        <path d="M10 11v3.5" />
        <path d="M13 11v3.5" />
        <path d="M16 11v3.5" />
      </svg>
    );
  }

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 4h-4a4 4 0 0 0-4 4v12" />
      <path d="M12 12a4 4 0 1 1 4 4" />
    </svg>
  )
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

export function SoundcloudWave(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M2 12h3v10H2zM19 4h3v16h-3zM7 8h3v8H7zM14 10h3v4h-3z" />
    </svg>
  );
}

export function MixcloudIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      stroke="currentColor" 
      strokeWidth="0" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M7.173 14.2307C3.336 14.2307 0 15.6037 0 17.5147C0 19.4247 3.336 20.7987 7.173 20.7987C11.01 20.7987 14.346 19.4247 14.346 17.5147C14.346 15.6037 11.01 14.2307 7.173 14.2307Z" />
      <path d="M16.827 3.2013C12.99 3.2013 9.654 4.5753 9.654 6.4853C9.654 7.5563 10.825 8.4743 12.502 9.0623C11.391 9.6803 10.53 10.4993 10.05 11.4173C9.809 11.8373 9.654 12.3183 9.654 12.8283C9.654 14.7383 12.99 16.1123 16.827 16.1123C20.664 16.1123 24 14.7383 24 12.8283C24 10.9183 20.664 9.5443 16.827 9.5443C15.244 9.5443 13.782 9.8033 12.622 10.2523C13.887 8.3123 16.086 7.0383 16.827 7.0383C20.664 7.0383 24 8.4123 24 10.3223C24 11.2403 22.829 12.0593 21.152 12.6473C22.263 12.0293 23.124 11.2103 23.604 10.2923C23.845 9.8723 24 9.3913 24 8.8813C24 6.9713 20.664 5.5973 16.827 5.5973C15.244 5.5973 13.782 5.8563 12.622 6.3053C13.887 4.3653 16.086 3.0913 16.827 3.0913C20.664 3.0913 24 4.4653 24 6.3753C24 6.4053 24 6.4353 23.995 6.4643C23.504 4.6193 20.491 3.2013 16.827 3.2013Z" />
    </svg>
  );
}

export function RadioTowerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.6 19.4L12 3l7.4 16.4" />
      <path d="M12 3v2" />
      <path d="M12 9v2" />
      <path d="M12 15v2" />
      <path d="M8 12h8" />
      <path d="M6 19h12" />
    </svg>
  );
}

export function UsersIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="8.5" cy="7" r="4" />
      <path d="M20 8v6" />
      <path d="M23 11h-6" />
    </svg>
  );
}

export function VideoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m22 8-6 4 6 4V8Z" />
      <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
    </svg>
  );
}
