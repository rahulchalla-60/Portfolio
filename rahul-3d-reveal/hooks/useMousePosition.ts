import { useEffect } from "react";
import { useSceneStore } from "@/store/scene-store";

/**
 * Writes normalized (-1..1) pointer position straight into the Zustand store.
 * Deliberately does NOT use useState — at 60fps that would re-render every
 * subscribed component on every pixel of mouse movement. Consumers inside
 * useFrame read getState().mouse instead.
 */
export function useMousePosition(): void {
  useEffect(() => {
    const setMouse = useSceneStore.getState().setMouse;

    function handlePointerMove(event: PointerEvent) {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      setMouse(x, y);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);
}
