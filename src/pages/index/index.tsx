/**
 * 样式强约束（兴趣卡落地页主应用）：
 * 布局、间距、字号、圆角、阴影、颜色等静态视觉必须优先使用 TailwindCSS className；
 * 禁止用成片内联 style 或页面级 SCSS/CSS 承接可用 Tailwind 表达的样式。
 * 内联 style 仅用于运行时动态值（接口背景图、主题色 token、动态定位/尺寸）或必要 Taro 补丁。
 * 禁止固定 px 的 Tailwind 任意值（如 w-[340px]、text-[14px]）；优先 text-xs/sm/base/lg 等标准字号类。
 */
import { View, Text, Image } from '@tarojs/components'
import { useRouter } from '@tarojs/taro'
import { CustomNavSpace } from '@/components/custom-nav-space'
import { BOX_ITEMS, SERIES_NAME, SERIES_TOTAL, findBox, revealLabel } from '@/lib/box'

const PAGE_BG = 'linear-gradient(180deg, #431F4E 0%, #33183E 48%, #2B1236 100%)'

const GALLERY_ROWS = [BOX_ITEMS.slice(0, 4), BOX_ITEMS.slice(4, 7)]

export default function Index() {
  const router = useRouter()
  const got = findBox(router.params?.got)
  const others = BOX_ITEMS.filter((item) => item !== got)

  return (
    // 深紫幕布渐变铺底：Tailwind 渐变类在小程序端不生效，这里用内联补丁保证首屏背景连续
    <View className="flex min-h-screen flex-col bg-[#2B1236]" style={{ backgroundImage: PAGE_BG }}>
      <CustomNavSpace />
      <View className="flex flex-1 flex-col px-4 pb-10">
        <View className="flex flex-col items-center pt-1">
          <Text className="text-xs tracking-widest text-[#F3D69A]/80">✦ 冬日奇想 ✦</Text>
          <Text className="mt-1 text-xl font-semibold leading-8 text-[#FFF7F0]">
            {`${SERIES_NAME} · 盲盒图鉴`}
          </Text>
          <Text className="mt-1 px-6 text-center text-xs leading-5 text-[#F5DCEC]/70">
            {`${SERIES_TOTAL} 款设计里 6 款常规、1 款金色隐藏，挑一盒拆开看看`}
          </Text>
        </View>

        {got ? (
          <View className="mt-4 flex flex-row items-center rounded-2xl border border-[#F3D69A]/45 bg-[#F3D69A]/10 px-3 py-2">
            <Image src={got.image} mode="aspectFit" className="mr-2 h-[2.6rem] w-[2.1rem]" />
            <View className="flex flex-col">
              <Text className="text-xs leading-5 text-[#F3D69A]/80">你刚拆到</Text>
              <Text className="text-sm font-medium leading-6 text-[#FFF7F0]">
                {revealLabel(got)}
              </Text>
            </View>
            <Text className="ml-auto text-xs leading-5 text-[#E7A9C8]">{got.tone}</Text>
          </View>
        ) : null}

        <View className="mt-5 flex flex-row items-center justify-between">
          <Text className="text-sm font-medium leading-6 text-[#FFF7F0]">七款图鉴</Text>
          <Text className="text-xs leading-5 text-[#F3D69A]/80">6 常规 · 1 隐藏</Text>
        </View>

        <View className="mt-2 flex flex-col">
          {GALLERY_ROWS.map((row, rowIndex) => (
            <View key={`gallery-${rowIndex}`} className="mb-2 flex flex-row">
              {row.map((item) => (
                <View
                  key={item.id}
                  className={
                    item === row[row.length - 1]
                      ? 'flex flex-1 flex-col items-center rounded-xl border border-[#F3D69A]/20 bg-white/5 px-1 pb-1 pt-2'
                      : 'mr-2 flex flex-1 flex-col items-center rounded-xl border border-[#F3D69A]/20 bg-white/5 px-1 pb-1 pt-2'
                  }
                >
                  <Image src={item.image} mode="aspectFit" className="h-[3.9rem] w-[3rem]" />
                  <Text className="mt-1 text-xs leading-4 text-[#F5DCEC]/80">{item.code}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        <Text className="mt-4 text-sm font-medium leading-6 text-[#FFF7F0]">每款一句话</Text>

        <View className="mt-2 flex flex-col">
          {others.map((item) => (
            <View
              key={`item-${item.id}`}
              className="mb-2 flex flex-row items-center rounded-2xl border border-[#F3D69A]/15 bg-[#3A2159]/70 px-3 py-2"
            >
              <Image src={item.image} mode="aspectFit" className="mr-3 h-[3.4rem] w-[2.7rem]" />
              <View className="flex flex-1 flex-col">
                <View className="flex flex-row items-center">
                  <Text
                    className={
                      item.hidden
                        ? 'text-sm font-medium leading-6 text-[#FFE9B8]'
                        : 'text-sm font-medium leading-6 text-[#F3D69A]'
                    }
                  >
                    {revealLabel(item)}
                  </Text>
                  {item.hidden ? null : (
                    <View className="ml-2 rounded-full border border-[#F3D69A]/30 px-1">
                      <Text className="text-xs leading-4 text-[#F3D69A]/90">{item.badge}</Text>
                    </View>
                  )}
                </View>
                <Text className="mt-1 text-xs leading-5 text-[#E7A9C8]">{item.tone}</Text>
                <Text className="mt-1 text-xs leading-5 text-[#F5DCEC]/70">{item.line}</Text>
              </View>
            </View>
          ))}
        </View>

        <View className="mt-2 rounded-2xl border border-[#F3D69A]/15 bg-black/20 px-3 py-3">
          <Text className="text-xs font-medium leading-5 text-[#FFF7F0]">关于这一系列</Text>
          <Text className="mt-1 block text-xs leading-5 text-[#F5DCEC]/70">
            六款常规盒子共用一枚精灵少女插画，靠花色、盒底烫金编号 S1–S6 区分；隐藏款把整只盒子换成金箔浮雕，只做图鉴展示。
          </Text>
          <Text className="mt-1 block text-xs leading-5 text-[#F5DCEC]/70">
            收集只在本次打开期间记录，关掉页面就会重置；这里不售卖、不标价、不兑换，也不涉及任何押注或交易。
          </Text>
        </View>

        <Text className="mt-4 block text-center text-xs leading-5 text-[#F5DCEC]/50">
          纯娱乐盲盒图鉴 · 不售卖不兑换 · 不联网
        </Text>
      </View>
    </View>
  )
}
