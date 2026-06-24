"use client";

import { useEffect, useState } from "react";

export function useColumnCount() {
  const [columnCount, setColumnCount] = useState(4);

  useEffect(() => {
    function updateColumnCount() {
      if (window.innerWidth < 640) setColumnCount(2);
      else if (window.innerWidth < 1024) setColumnCount(3);
      else setColumnCount(4);
    }

    updateColumnCount();
    window.addEventListener("resize", updateColumnCount);
    return () => window.removeEventListener("resize", updateColumnCount);
  }, []);

  return columnCount;
}
