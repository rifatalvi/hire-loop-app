'use client';

import dynamic from 'next/dynamic';

// Navbar uses useSession (better-auth React hook) which calls useRef internally.
// Loading it with ssr:false prevents "Cannot read properties of null (reading 'useRef')"
// during Next.js server-side prerendering.
const Navbar = dynamic(() => import('./Navbar'), { ssr: false });

export default function NavbarWrapper() {
  return <Navbar />;
}
