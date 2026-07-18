import { motion } from "framer-motion";
import { useDateStore } from "@/store/dateStore";

/**
 * 封面页：信封 + 轻触打开
 */
export default function CoverPage() {
  const nextStep = useDateStore((s) => s.nextStep);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-screen flex-col items-center justify-center px-6 pt-20 pb-12"
    >
      {/* 浮动装饰 - 左上方心形 */}
      <div className="absolute left-6 top-28 float-heart text-4xl" style={{ animationDelay: "0s" }}>
        💖
      </div>
      <div
        className="absolute right-12 top-44 float-heart text-3xl"
        style={{ animationDelay: "0.8s" }}
      >
        💗
      </div>
      <div
        className="absolute left-10 top-72 twinkle-star text-2xl"
        style={{ animationDelay: "0.3s" }}
      >
        ⭐
      </div>
      <div
        className="absolute right-8 bottom-48 gentle-wiggle text-3xl"
        style={{ animationDelay: "1s" }}
      >
        🦋
      </div>

      {/* 标题文字 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-4 text-center"
      >
        <h1 className="text-[28px] font-semibold leading-relaxed text-gray-800">
          想约你吃顿好吃的
          <br />
          准备了一个小{" "}
          <span className="text-pink-500" style={{ fontStyle: "italic" }}>
            Moment
          </span>
        </h1>
        <p className="mt-3 text-base text-gray-400">请收下这份约饭邀请</p>
      </motion.div>

      {/* 信封图标 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
        className="envelope-bounce my-6"
      >
        <div className="relative">
          {/* 信封主体 - 使用 emoji 模拟像素风 */}
          <div
            className="flex h-40 w-52 items-center justify-center rounded-2xl"
            style={{
              background:
                "linear-gradient(145deg, #ffe5ec 0%, #ffc9d6 50%, #ffb3c6 100%)",
              boxShadow:
                "0 12px 32px rgba(255, 150, 180, 0.35), inset 0 2px 4px rgba(255,255,255,0.5)",
            }}
          >
            {/* 信封封口 */}
            <div
              className="absolute -top-2 left-1/2 h-16 w-48 -translate-x-1/2 rounded-t-lg"
              style={{
                background:
                  "linear-gradient(180deg, #ffd1dc 0%, #ffb6c1 100%)",
                clipPath: "polygon(0 100%, 50% 0%, 100% 100%)",
              }}
            />
            {/* 中央爱心 */}
            <div className="relative z-10 text-5xl heart-beat">💗</div>
          </div>
        </div>
      </motion.div>

      {/* 打开按钮 */}
      <motion.button
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        onClick={nextStep}
        className="pixel-btn mt-4 flex items-center gap-2 bg-gradient-to-b from-pink-400 to-pink-500 px-12 py-4 text-lg font-medium text-white"
      >
        轻触打开
        <span>→</span>
      </motion.button>

      {/* 底部装饰花束 */}
      <div className="bottom-decor">💐</div>
    </motion.div>
  );
}
