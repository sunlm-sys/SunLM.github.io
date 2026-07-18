import { motion } from "framer-motion";
import { Heart, Clock, MapPin, Utensils, Sparkles, Navigation } from "lucide-react";
import { useDateStore } from "@/store/dateStore";
import { dateConfig, foodOptions, locationOptions } from "@/data/dateConfig";

/**
 * 最终详情页：约会汇总
 */
export default function DetailsPage() {
  const {
    selectedFood,
    selectedLocation,
    customFoodText,
    customLocationText,
    mapLocation,
  } = useDateStore();

  // 美食：选了"其他"用自定义文本，否则用预设名称
  const isFoodOther = selectedFood === "other";
  const foodName = isFoodOther
    ? customFoodText || dateConfig.customFood
    : foodOptions.find((f) => f.id === selectedFood)?.name ||
      dateConfig.customFood;
  const foodEmoji = isFoodOther
    ? "📝"
    : foodOptions.find((f) => f.id === selectedFood)?.emoji || "🍱";

  // 地点：选了"其他"用自定义文本，否则用预设名称
  const isLocationOther = selectedLocation === "other";
  const locationName = isLocationOther
    ? customLocationText || dateConfig.customLocation
    : locationOptions.find((l) => l.id === selectedLocation)?.name ||
      dateConfig.customLocation;
  const locationEmoji = isLocationOther
    ? "📝"
    : locationOptions.find((l) => l.id === selectedLocation)?.emoji || "📍";

  /** 打开高德地图导航 */
  const handleNavigate = () => {
    if (!mapLocation) return;
    // 高德地图 URL Scheme：在手机上会唤起 App，PC 上会打开网页版
    const amapUrl = `https://uri.amap.com/marker?position=${mapLocation.lng},${mapLocation.lat}&name=${encodeURIComponent(
      mapLocation.address,
    )}&coordinate=wgs84&callnative=1`;
    window.open(amapUrl, "_blank");
  };

  const details = [
    {
      icon: Clock,
      label: "约会时间",
      value: dateConfig.time,
      emoji: "⏰",
      delay: 0.2,
    },
    {
      icon: Utensils,
      label: "吃什么",
      value: foodName,
      emoji: foodEmoji,
      delay: 0.35,
    },
    {
      icon: MapPin,
      label: "在哪里",
      value: locationName,
      emoji: locationEmoji,
      delay: 0.5,
    },
    {
      icon: Sparkles,
      label: "约会内容",
      value: dateConfig.content,
      emoji: "✨",
      delay: 0.65,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-screen flex-col px-5 pt-24 pb-12"
    >
      {/* 顶部大标题 + 庆祝 */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-pink-100/80 px-4 py-1.5 text-sm text-pink-500">
          <Heart className="h-4 w-4 fill-pink-500" />
          已接受你的邀请
        </div>
        <h1 className="mt-5 text-[26px] font-semibold text-gray-800">
          太棒啦！
          <br />
          <span className="text-pink-500">我们的约会就这么定了</span>
        </h1>
      </motion.div>

      {/* 详情卡片列表 */}
      <div className="mt-6 space-y-3">
        {details.map((item) => {
          const Icon = item.icon;
          const isLocation = item.label === "在哪里";
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: item.delay, duration: 0.5 }}
              className="flex items-center gap-4 rounded-2xl bg-white/90 p-4 shadow-sm backdrop-blur-sm"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                style={{
                  background:
                    "linear-gradient(145deg, #ffe5ec 0%, #ffd1dc 100%)",
                }}
              >
                <span className="text-2xl">{item.emoji}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400">{item.label}</p>
                <p className="mt-0.5 whitespace-pre-line break-words text-base font-medium text-gray-800">
                  {item.value}
                </p>
                {/* 地点卡片：如果有地图选点坐标，显示导航按钮 */}
                {isLocation && mapLocation && (
                  <button
                    onClick={handleNavigate}
                    className="mt-2 inline-flex items-center gap-1 rounded-full bg-pink-100 px-3 py-1 text-xs text-pink-500 transition-colors hover:bg-pink-200"
                  >
                    <Navigation className="h-3 w-3" />
                    导航前往
                  </button>
                )}
              </div>
              <Icon className="h-5 w-5 shrink-0 text-pink-300" />
            </motion.div>
          );
        })}
      </div>

      {/* 底部期待语 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-6 rounded-3xl bg-gradient-to-br from-pink-50 to-purple-50 p-6 text-center"
      >
        <Heart className="mx-auto h-8 w-8 heart-beat fill-pink-400 text-pink-400" />
        <p className="mt-3 text-base font-medium text-gray-700">
          {dateConfig.closingMessage}
        </p>
        <p className="mt-2 text-xs text-gray-400">— {dateConfig.signature} —</p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-6 mb-4 text-center text-sm text-gray-400"
      >
        ❤ 期待与你相见 ❤
      </motion.p>
    </motion.div>
  );
}
