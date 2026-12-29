import { useEffect, useRef, useState } from 'react'
import './index.scss'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { CustomNavSpace } from '@/components/custom-nav-space'
import { BOX_ITEMS, SERIES_NAME, SERIES_TOTAL, type BoxItem, revealLabel } from '@/lib/box'
import boxBackground from '@/assets/astra/box-background.png'
import boxStar from '@/assets/astra/box-star.png'
import boxSubject from '@/assets/astra/box-subject.png'

function PackArtwork({ className = '' }: { className?: string }) {
  return (
    <View className={`astra-pack-artwork ${className}`}>
      <Image src={boxBackground} mode="aspectFit" className="astra-pack-layer astra-pack-background" />
      <Image src={boxStar} mode="aspectFit" className="astra-pack-layer astra-pack-star" />
      <Image src={boxSubject} mode="aspectFit" className="astra-pack-layer astra-pack-subject" />
    </View>
  )
}

type Phase = 'idle' | 'opening' | 'card' | 'result'

export default function Index() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [current, setCurrent] = useState<BoxItem | null>(null)
  const [inventory, setInventory] = useState<BoxItem[]>([])
  const [opened, setOpened] = useState(0)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const later = (callback: () => void, ms: number) => {
    timers.current.push(setTimeout(callback, ms))
  }

  const openPack = () => {
    if (phase !== 'idle') return
    const item = BOX_ITEMS[Math.floor(Math.random() * BOX_ITEMS.length)]
    setCurrent(item)
    setPhase('opening')
    later(() => setPhase('card'), 1250)
    later(() => setPhase('result'), 2250)
    later(() => {
      setInventory((list) => [item, ...list])
      setOpened((count) => count + 1)
    }, 2800)
  }

  const closeModal = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setPhase('idle')
    setCurrent(null)
  }

  const shareResult = () => {
    if (!current) return
    Taro.setClipboardData({
      data: `我在星愿盲盒抽到了「${revealLabel(current)}」✨`,
      success: () => Taro.showToast({ title: '星愿已复制', icon: 'success' }),
    })
  }

  const progress = Math.min((inventory.length / SERIES_TOTAL) * 100, 100)

  return (
    <View className="astra-page min-h-screen flex flex-col">
      <CustomNavSpace />
      <View className="astra-shell flex flex-1 flex-col px-4 pb-8">
        <View className="flex items-center justify-between border-b border-white/10 pb-4">
          <View className="flex items-center">
            <Text className="astra-star mr-2 text-xl">✧</Text>
            <Text className="astra-wordmark text-sm tracking-widest">ASTRA</Text>
          </View>
          <View className="flex items-center rounded-full border border-amber-200/20 bg-white/5 px-3 py-2">
            <Text className="mr-2 text-xs text-amber-200">✦ 星愿收藏</Text>
            <Text className="text-xs font-semibold text-white">{Math.min(inventory.length, SERIES_TOTAL)} / {SERIES_TOTAL}</Text>
          </View>
        </View>

        <View className="mx-auto mt-7 w-full">
          <View className="mb-3 flex items-end justify-between px-1">
            <View>
              <Text className="block text-xs tracking-widest text-cyan-100/60">MYSTIC COLLECTION</Text>
              <Text className="mt-1 block text-sm text-white/90">选择一个星愿盲盒</Text>
            </View>
            <View className="text-right">
              <Text className="block text-xs text-white/50">本轮已开启</Text>
              <Text className="mt-1 block text-sm text-amber-200">{opened}<Text className="text-white/45"> / {SERIES_TOTAL}</Text></Text>
            </View>
          </View>

          <View className="grid grid-cols-3 gap-2">
            {BOX_ITEMS.map((item, index) => (
              <View
                key={item.id}
                className="astra-pack-wrap flex flex-col items-center"
                onClick={openPack}
              >
                <View className="astra-pack-frame relative flex w-full items-center justify-center rounded-xl border border-amber-200/15 bg-white/[0.035] px-1 py-2">
                  <Text className="absolute left-2 top-1 text-xs tracking-widest text-amber-100/50">{String(index + 1).padStart(2, '0')}</Text>
                  <PackArtwork className="astra-pack" />
                </View>
                <Text className="mt-2 text-xs tracking-wider text-amber-100/90">{item.code} 星愿盒</Text>
                <Text className="mt-1 text-xs text-violet-200/50">点击开启 ✦</Text>
              </View>
            ))}
          </View>

          <View className="mt-5 flex items-center gap-3 px-1">
            <View className="astra-progress-track flex-1">
              <View className="astra-progress-fill" style={{ width: `${progress}%` }} />
            </View>
            <Text className="text-xs tracking-widest text-white/45">{Math.min(inventory.length, SERIES_TOTAL)} / {SERIES_TOTAL} COLLECTED</Text>
          </View>
        </View>

        <View className="mt-7 rounded-2xl border border-white/10 bg-[#090f2c]/60 p-4">
          <View className="mb-3 flex items-center justify-between">
            <Text className="text-xs tracking-widest text-amber-100">✧ 我的星愿图鉴</Text>
            <Text className="text-xs text-white/40">{inventory.length ? `已收集 ${inventory.length} 张` : '尚未收集'}</Text>
          </View>
          {inventory.length ? (
            <View className="flex flex-row flex-wrap gap-2">
              {inventory.map((item, index) => (
                <View key={`${item.id}-${index}`} className="astra-thumb overflow-hidden rounded-lg border border-amber-200/50">
                  <Image src={item.image} mode="aspectFit" className="h-full w-full" />
                </View>
              ))}
            </View>
          ) : (
            <View className="flex min-h-16 items-center justify-center">
              <Text className="text-xs text-white/35">开启第一份星愿，点亮你的收藏</Text>
            </View>
          )}
        </View>

        <Text className="mt-6 text-center text-xs tracking-widest text-white/25">FOLLOW THE STARS · FIND YOUR MAGIC</Text>
        <Text className="mt-2 text-center text-xs text-white/30">纯娱乐盲盒图鉴 · 不售卖不兑换</Text>
      </View>

      {phase !== 'idle' && current ? (
        <View className="astra-modal fixed inset-0 z-50 flex items-center justify-center px-5" onClick={closeModal}>
          <View className="astra-stage relative flex w-full flex-col items-center justify-center" onClick={(event) => event.stopPropagation()}>
            <View className="astra-stage-glow" />
            <View className="absolute right-0 top-0 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5" onClick={closeModal}>
              <Text className="text-2xl text-white/70">×</Text>
            </View>
            <Text className="z-10 mb-5 text-xs tracking-widest text-amber-100/80">
              {phase === 'result' ? `✦ ${current.badge} · 星愿已降临 ✦` : phase === 'card' ? '✧ 命运为你翻开这一页 ✧' : '✦ 星愿正在降临 ✦'}
            </Text>
            {phase === 'opening' ? (
              <PackArtwork className="astra-reveal-image z-10" />
            ) : (
              <View className={`astra-card-wrap z-10 ${phase === 'result' ? 'astra-card-flipped' : ''}`}>
                <View className="astra-card-inner">
                  <View className="astra-card-side astra-card-back flex items-center justify-center">
                    <View className="flex h-full w-full flex-col items-center justify-center">
                      <Text className="astra-wordmark text-2xl tracking-widest">ASTRA</Text>
                      <Text className="mt-3 text-xs tracking-widest text-amber-100/70">YOUR WISH · YOUR STAR</Text>
                      <Text className="mt-8 text-3xl text-amber-200">✧</Text>
                    </View>
                  </View>
                  <View className="astra-card-side astra-card-front">
                    <Image src={current.image} mode="aspectFit" className="h-full w-full" />
                  </View>
                </View>
              </View>
            )}
            {phase === 'result' ? (
              <View className="z-20 mt-5 flex flex-col items-center">
                <Text className="text-xs tracking-widest text-amber-200/65">YOUR STAR IS HERE</Text>
                <Text className="mt-2 text-2xl font-semibold tracking-widest text-amber-50">{revealLabel(current)}</Text>
                <Text className="mt-2 text-xs text-white/55">{current.line}</Text>
                <View className="mt-6 flex flex-row items-center gap-3">
                  <View className="astra-action-ghost rounded-full px-5 py-3" onClick={shareResult}>
                    <Text className="text-xs text-amber-100">分享这份星愿</Text>
                  </View>
                  <View className="astra-action-primary rounded-full px-5 py-3" onClick={closeModal}>
                    <Text className="text-xs font-semibold text-[#382348]">再选一个 ✦</Text>
                  </View>
                </View>
              </View>
            ) : (
              <Text className="z-10 mt-5 text-xs text-white/45">{phase === 'card' ? '轻轻翻开，看看你的专属星愿' : '正在拆开你的专属星愿…'}</Text>
            )}
          </View>
        </View>
      ) : null}
    </View>
  )
}
