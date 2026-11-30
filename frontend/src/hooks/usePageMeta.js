import { useEffect } from 'react';

/**
 * usePageMeta Custom Hook
 * Sets document.title and meta[name="description"] dynamically on route change
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    if (title) {
      const cleanTitle = title.replace(/\s*\|\s*GoHy Digitals$/i, '').trim();
      document.title = `${cleanTitle} | GoHy Digitals`;
    }

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
