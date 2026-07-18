import { useState } from "react";
import { Heart, Music, X } from "lucide-react";
import {
  useDateStore,
  getMainStep,
  MAIN_STEPS_TOTAL,
  STEPS,
} from "@/store/dateStore";

/**
 * 顶部进度指示器 + 音乐按钮
 * 主步骤映射：FOOD/FOOD_OTHER 都算第 4 步，LOCATION/LOCATION_OTHER 都算第 5 步
 */
export default function ProgressHeader({
  showClose = false,
  onClose,
}: {
  showClose?: boolean;
  onClose?: () => void;
}) {
  const { currentStep, goToStep } = useDateStore();
  const [musicOn, setMusicOn] = useState(false);

  const mainStep = getMainStep(currentStep);

  // 是否允许点击进度条回退（只允许在已完成的步骤间回退）
  const canGoTo = (mainIdx: number) => mainIdx < mainStep;

  const handleStepClick = (mainIdx: number) => {
    if (!canGoTo(mainIdx)) return;
    // 主步骤 → 实际步骤映射（回退时优先回到主选择页，非 Other 页）
    const targetStepMap: Record<number, number> = {
      1: STEPS.COVER,
      2: STEPS.INTRO,
      3: STEPS.ACCEPT,
      4: STEPS.FOOD,
      5: STEPS.LOCATION,
      6: STEPS.DETAILS,
    };
    goToStep(targetStepMap[mainIdx] ?? 0);
  };

  return (
    <div className="fixed left-0 right-0 top-0 z-30 flex items-center justify-between px-5 pt-12 sm:pt-8">
      {/* 左上角：心形进度 */}
      <div className="relative flex items-center">
        <div className="relative">
          <Heart
            className="h-12 w-12 fill-pink-400 text-pink-400 heart-beat drop-shadow-sm"
            strokeWidth={1.5}
          />
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
            {mainStep}
          </span>
        </div>

        {/* 进度条 */}
        <div className="ml-3 flex items-center gap-1.5">
          {Array.from({ length: MAIN_STEPS_TOTAL }).map((_, i) => {
            const mainIdx = i + 1;
            const isCurrent = mainIdx === mainStep;
            const isDone = mainIdx < mainStep;
            const clickable = canGoTo(mainIdx);
            return (
              <button
                key={i}
                onClick={() => handleStepClick(mainIdx)}
                disabled={!clickable}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isDone
                    ? "w-5 bg-pink-400"
                    : isCurrent
                    ? "w-3 bg-pink-300"
                    : "w-2 bg-pink-200/60"
                } ${clickable ? "cursor-pointer hover:bg-pink-500" : "cursor-default"}`}
                aria-label={`步骤 ${mainIdx}`}
              />
            );
          })}
        </div>
      </div>

      {/* 右上角按钮组 */}
      <div className="flex items-center gap-2">
        {/* 音乐按钮 */}
        <button
          onClick={() => setMusicOn((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 backdrop-blur-sm shadow-sm"
          aria-label="音乐开关"
        >
          <Music
            className={`h-5 w-5 text-pink-500 ${musicOn ? "music-spin" : "opacity-50"}`}
          />
        </button>

        {/* 关闭按钮 */}
        {showClose && (
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 backdrop-blur-sm shadow-sm"
            aria-label="关闭"
          >
            <X className="h-5 w-5 text-pink-500" />
          </button>
        )}
      </div>
    </div>
  );
}
