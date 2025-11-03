
import React from 'react';

export const ChefHatIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.83 2.17C18.44 1.78 17.96 1.56 17.45 1.56C16.94 1.56 16.45 1.78 16.07 2.17C15.68 2.56 15.46 3.04 15.46 3.55C15.46 4.06 15.68 4.54 16.07 4.93C16.26 5.12 16.48 5.28 16.73 5.4C16.26 6.39 15.93 7.46 15.76 8.56L15.08 8.35C15.25 7.21 15.25 6.03 15.08 4.9C14.9 3.73 14.51 2.64 13.91 1.69C13.31 0.74 12.43 0 11.5 0C10.57 0 9.69 0.74 9.09 1.69C8.49 2.64 8.1 3.73 7.92 4.9C7.75 6.03 7.75 7.21 7.92 8.35L7.24 8.56C7.07 7.46 6.74 6.39 6.27 5.4C6.52 5.28 6.74 5.12 6.93 4.93C7.32 4.54 7.54 4.06 7.54 3.55C7.54 3.04 7.32 2.56 6.93 2.17C6.55 1.78 6.06 1.56 5.55 1.56C5.04 1.56 4.56 1.78 4.17 2.17C3.78 2.56 3.56 3.04 3.56 3.55C3.56 4.06 3.78 4.54 4.17 4.93C4.36 5.12 4.58 5.28 4.83 5.4C4.1 6.81 3.75 8.36 3.8 9.94L4 10C4 16 8.24 19 12 19C15.76 19 20 16 20 10L20.2 9.94C20.25 8.36 19.9 6.81 19.17 5.4C19.42 5.28 19.64 5.12 19.83 4.93C20.22 4.54 20.44 4.06 20.44 3.55C20.44 3.04 20.22 2.56 19.83 2.17L18.83 2.17Z" />
    <path d="M4 20H20V22H4V20Z" />
  </svg>
);

export const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
  </svg>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" />
  </svg>
);
