import { useEffect, useRef } from 'react';

/**
 * 自定义 Hook：使用 Intersection Observer 实现滚动揭示效果
 * 当带有 'reveal' 类名的元素滚动进入视口时，自动添加 'visible' 类名
 */
export function useScrollReveal(): void {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);
}

export default useScrollReveal;
