'use client';
import { useEffect } from 'react';

export default function ServiceGA({ id, name }) {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.gtag) return;
    window.gtag('event', 'view_item', {
      item_id: id,
      item_name: name,
      item_category: 'Servicio',
    });
  }, [id, name]);
  return null;
}
