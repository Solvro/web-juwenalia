import { useEffect, useState } from "react";

export function useWindowDimensions() {
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    // Fires once on start, and again when the page content changes its size.
    const observer = new ResizeObserver(() => {
      setWindowDimensions({
        width: document.body.offsetWidth,
        height: document.body.offsetHeight,
      });
    });
    observer.observe(document.body);
    return () => {
      observer.disconnect();
    };
  }, []);

  return windowDimensions;
}
