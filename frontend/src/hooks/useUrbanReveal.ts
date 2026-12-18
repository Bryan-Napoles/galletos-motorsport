import { useEffect } from 'react';

export const useUrbanReveal = () => {
  useEffect(() => {
    const root = document.querySelector('.home-page');

    if (
      !root ||
      !('IntersectionObserver' in window) ||
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }

    const elements = Array.from(
      root.querySelectorAll<HTMLElement>(
        '.home-section-heading, .category-card, [data-urban-reveal]'
      )
    ).filter((element) => {
      const parentSection = element.parentElement?.closest(
        '[data-urban-reveal]'
      );

      return !parentSection;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-urban-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    elements.forEach((element, index) => {
      element.classList.add('urban-reveal');

      element.style.setProperty(
        '--urban-delay',
        `${(index % 3) * 0.12}s`
      );

      observer.observe(element);
    });

    return () => {
      observer.disconnect();

      elements.forEach((element) => {
        element.classList.remove(
          'urban-reveal',
          'is-urban-visible'
        );

        element.style.removeProperty('--urban-delay');
      });
    };
  }, []);
};