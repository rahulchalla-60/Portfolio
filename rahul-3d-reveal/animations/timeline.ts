import anime from "animejs";
import { useSceneStore } from "@/store/scene-store";
import type { SceneStage } from "@/types/scene";

interface StageDef {
  stage: SceneStage;
  duration: number;
  easing: string;
}

/**
 * A single anime.js timeline animates one plain object's `progress` field from
 * 0 to 1 per stage; on each update we push stage + progress into the Zustand
 * store, which is what TileField/CameraRig actually read inside useFrame.
 * anime.js never touches Three.js objects directly — it only drives the store.
 */
const STAGES: StageDef[] = [
  { stage: "cube-intro", duration: 1200, easing: "easeOutCubic" },
  { stage: "cube-traversal", duration: 8000, easing: "linear" },
  { stage: "assembly", duration: 3500, easing: "easeOutElastic(1, 0.6)" },
  { stage: "settled", duration: 1200, easing: "easeOutCubic" },
];

export function playRevealTimeline(reducedMotion: boolean): anime.AnimeTimelineInstance {
  const { setStage, setStageProgress, setHeroContentVisible } = useSceneStore.getState();

  if (reducedMotion) {
    // Skip straight to the settled name with content visible — no sense animating
    // 8 seconds of traversal for someone who asked to reduce motion.
    setStage("settled");
    setStageProgress(1);
    setHeroContentVisible(true);
    return anime.timeline();
  }

  const timeline = anime.timeline({ autoplay: true });
  const progressCarrier = { value: 0 };

  for (const { stage, duration, easing } of STAGES) {
    timeline.add({
      targets: progressCarrier,
      value: [0, 1],
      duration,
      easing,
      begin: () => setStage(stage),
      update: () => setStageProgress(progressCarrier.value),
      complete: () => {
        if (stage === "settled") setHeroContentVisible(true);
      },
    });
  }

  return timeline;
}
