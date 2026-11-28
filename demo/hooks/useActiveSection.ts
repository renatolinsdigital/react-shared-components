import { useEffect, useState } from 'react';

/**
 * The id of the section the reader is on, for the sidebar to highlight. A section counts once it
 * crosses a band near the top of the viewport; when two do, the earlier one in `ids` wins.
 * `ids` must be a stable array, in page order.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const intersecting = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id);
          else intersecting.delete(entry.target.id);
        }
        const firstVisible = ids.find((id) => intersecting.has(id));
        if (firstVisible) setActiveId(firstVisible);
      },
      // The band: from just under the top bar to 60% of the way down
      { rootMargin: '-72px 0px -60% 0px' },
    );

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
