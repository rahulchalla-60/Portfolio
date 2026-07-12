import { useEffect } from "react";
import { useSceneStore } from "@/store/scene-store";

export function useReducedMotion(): void {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setReducedMotion = useSceneStore.getState().setReducedMotion;

    setReducedMotion(query.matches);

    function handleChange(event: MediaQueryListEvent) {
      setReducedMotion(event.matches);
    }

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);
}
