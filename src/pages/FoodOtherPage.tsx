import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Heart } from "lucide-react";
import { useDateStore, STEPS } from "@/store/dateStore";

/**
 * 美食自定义输入页
 * 当用户在美食页点击"其他"时跳转至此
 */
export default function FoodOtherPage() {
  const { customFoodText, setCustomFoodText, nextStep, goToStep } = useDateStore();
  const [text, setText] = useState(customFoodText);

  const handleConfirm = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setCustomFoodText(trimmed);
    nextStep();
  };

  const handleBack = () => {
    // 返回美食选择页
    goToStep(STEPS.FOOD);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-screen flex-col px-5 pt-24 pb-12"
    >
      {/* 装饰 */}
      <div
        className="absolute right-6 top-32 float-heart text-2xl"
        style={{ animationDelay: "0.4s" }}
      >
        💗
      </div>
      <div
        className="absolute left-8 top-44 twinkle-star text-xl"
        style={{ animationDelay: "0.2s" }}
      >
        ✨
      </div>

      {/* 返回按钮 */}
      <button
        onClick={handleBack}
        className="mb-4 flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-pink-500"
      >
        <ArrowLeft className="h-4 w-4" />
        返回选择
      </button>

      {/* 标题 */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="mb-2 text-center"
      >
        <div className="mb-3 text-5xl">🍽️</div>
        <h1 className="text-[26px] font-semibold text-gray-800">
          想吃点特别的？
        </h1>
        <p className="mt-2 text-sm text-gray-400">
          告诉我你想吃什么，我都依你～
        </p>
      </motion.div>

      {/* 输入框 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-8"
      >
        <label className="mb-2 block text-sm font-medium text-gray-500">
          想吃的东西
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="例如：日式拉面、韩式炸鸡、泰式咖喱..."
          rows={4}
          maxLength={60}
          autoFocus
          className="w-full resize-none rounded-2xl border-2 border-pink-200 bg-white/90 p-4 text-base text-gray-800 shadow-sm outline-none transition-colors placeholder:text-gray-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100"
        />
        <div className="mt-2 flex justify-end">
          <span className="text-xs text-gray-300">{text.length}/60</span>
        </div>
      </motion.div>

      {/* 快捷提示标签 */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="mt-4"
      >
        <p className="mb-2 text-xs text-gray-400">也许你想试试：</p>
        <div className="flex flex-wrap gap-2">
          {["日式拉面", "韩式炸鸡", "泰式咖喱", "意大利面", "墨西哥卷", "越南河粉"].map(
            (tag) => (
              <button
                key={tag}
                onClick={() => setText(tag)}
                className="rounded-full bg-white px-3 py-1.5 text-sm text-gray-500 shadow-sm transition-colors hover:bg-pink-50 hover:text-pink-500"
              >
                {tag}
              </button>
            ),
          )}
        </div>
      </motion.div>

      {/* 确认按钮 */}
      <div className="mt-auto pt-6">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          onClick={handleConfirm}
          disabled={!text.trim()}
          className={`pixel-btn flex w-full items-center justify-center gap-2 py-4 text-lg font-medium text-white ${
            text.trim()
              ? "bg-gradient-to-b from-pink-400 to-pink-500"
              : "cursor-not-allowed bg-gray-200 opacity-60"
          }`}
        >
          确认
          <Heart className="h-4 w-4 fill-white" />
        </motion.button>
      </div>

      {/* 底部装饰 */}
      <div className="bottom-decor">🌸</div>
    </motion.div>
  );
}
