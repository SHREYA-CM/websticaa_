// ✅ src/components/Icons.tsx

export const ChevronDown = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

export const LayoutTemplate = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <rect width="18" height="7" x="3" y="3" rx="1"></rect>
    <rect width="9" height="7" x="3" y="14" rx="1"></rect>
    <rect width="5" height="7" x="16" y="14" rx="1"></rect>
  </svg>
);

export const Figma = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <circle cx="12" cy="12" r="3"></circle>
    <circle cx="12" cy="4" r="3"></circle>
    <circle cx="6" cy="8" r="3"></circle>
    <circle cx="18" cy="8" r="3"></circle>
    <circle cx="12" cy="20" r="3"></circle>
  </svg>
);

export const Palette = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M12 3a9 9 0 0 0 0 18c1.7 0 3-1.3 3-3s-1.3-3-3-3h-1c-1.7 0-3-1.3-3-3s1.3-3 3-3h1a3 3 0 0 0 3-3c0-1.7-1.3-3-3-3z"></path>
  </svg>
);

export const FileText = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
  </svg>
);

export const FramerIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path d="M18 9V3H6v6H0v6h6v6h6v-6h6V9h-6Zm0 0h6v6h-6V9Z"></path>
  </svg>
);

export const BootstrapIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16" {...props}>
    <path d="M5.062 12h3.475c1.804 0 2.888-1.077 2.888-2.5 0-1.423-1.084-2.5-2.888-2.5H5.062v5z"></path>
    <path d="M4.058 12V4h4.475c2.83 0 4.537 1.43 4.537 4s-1.707 4-4.537 4H4.058z"></path>
  </svg>
);

export const Library = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M16 6l4 14"></path>
    <path d="M12 6v14"></path>
    <path d="M8 8v12"></path>
    <path d="M4 4v16"></path>
  </svg>
);
