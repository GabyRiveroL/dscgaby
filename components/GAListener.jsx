'use client';
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export default function GAListener() {
  const pathname = usePathname();
  const search = useSearchParams();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.gtag) return;
    const path = pathname + (search?.toString() ? `?${search.toString()}` : '');
    window.gtag('event', 'page_view', { page_path: path });
  }, [pathname, search]);

  return null;
}
