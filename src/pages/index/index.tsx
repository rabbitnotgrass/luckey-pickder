/**
 * 样式强约束（兴趣卡落地页主应用）：
 * 布局、间距、字号、圆角、阴影、颜色等静态视觉优先使用 className；
 * 内联 style 仅用于运行时动态值或必要 Taro 补丁。
 */
import { useCallback, useEffect, useState } from 'react'
import { Image, Text, View } from '@tarojs/components'
import { Button } from '@open-dy/vibecoding-sdk-taro/ui/button'
import Taro from '@tarojs/taro'
import { CustomNavSpace } from '@/components/custom-nav-space'
import boxArt from '@/assets/blind-box/astra-box.webp'
import cardBack from '@/assets/blind-box/card-back.webp'
import snowKitten from '@/assets/blind-box/snow-kitten.jpg'
import crystalDragon from '@/assets/blind-box/crystal-dragon.jpg'
import sunFox from '@/assets/blind-box/sun-fox.jpg'
import moonBunny from '@/assets/blind-box/moon-bunny.jpg'
import oceanTurtle from '@/assets/blind-box/ocean-turtle.jpg'
import blossomFawn from '@/assets/blind-box/blossom-fawn.jpg'

const cards = [
  { id: 'snow', name: '薄荷熊', description: '把冬日的温柔送给你', image: snowKitten, rarity: 'SSR' },
  { id: 'dragon', name: '星晶龙', description: '愿每个梦想都闪闪发光', image: crystalDragon, rarity: 'SR' },
  { id: 'fox', name: '鎏金狐', description: '幸运会循着光找到你', image: sunFox, rarity: 'SSR' },
  { id: 'bunny', name: '月兔兔', description: '月光替你收藏小小心愿', image: moonBunny, rarity: 'R' },
  { id: 'turtle', name: '海蓝龟', description: '慢一点，也会抵达星辰', image: oceanTurtle, rarity: 'SR' },
  { id: 'fawn', name: '樱花鹿', description: '愿你永远拥有柔软春天', image: blossomFawn, rarity: 'R' },
  { id: 'hidden', name: '星羽灵雀', description: '以星辉羽翼，守护每一个闪耀的愿望', image: blossomFawn, rarity: 'SSS' },
]

type Phase = 'box' | 'card' | 'result'

export default function Index() {
  const [inventory, setInventory] = useState<string[]>([])
  const [active, setActive] = useState<typeof cards[number] | null>(null)
  const [phase, setPhase] = useState<Phase>('box')
  const [flipped, setFlipped] = useState(false)
  const [probability, setProbability] = useState(false)

  const collect = useCallback(
    (id: string) => setInventory(old => (old.includes(id) ? old : [id, ...old])),
    [],
  )

  useEffect(() => {
    if (!active) return
    setPhase('box')
    setFlipped(false)
    const openTimer = setTimeout(() => setPhase('card'), 1450)
    const flipTimer = setTimeout(() => setFlipped(true), 2300)
    const doneTimer = setTimeout(() => {
      setPhase('result')
      collect(active.id)
    }, 3150)
    return () => {
      clearTimeout(openTimer)
      clearTimeout(flipTimer)
      clearTimeout(doneTimer)
    }
  }, [active, collect])

  const scrollCollection = () => {
    Taro.pageScrollTo({ selector: '#collection-panel', duration: 300 })
  }

  const share = () => {
    if (!active) return
    Taro.setClipboardData({
      data: `我在 ASTRA 星愿盲盒抽到了「${active.name}」✨`,
      success: () => Taro.showToast({ title: '分享文案已复制', icon: 'success' }),
    })
  }

  const openBox = () => {
    setActive(cards[Math.floor(Math.random() * cards.length)])
  }

  const collected = new Set(inventory)
  const phaseLabel =
    phase === 'result'
      ? `✦ ${active?.rarity ?? ''} · 星愿已降临 ✦`
      : phase === 'card'
        ? '✧ 命运为你翻开这一页 ✧'
        : '✦ 星愿正在降临 ✦'

  return (
    <View className="astra-page">
      <CustomNavSpace />
      <View className="astra-shell">
        <View className="activity-heading">
          <Text className="activity-title text-xl">
            <Text className="title-spark text-xs">◆</Text> #冬日奇想 抽个盲盒 <Text className="title-spark text-xs">◆</Text>
          </Text>
          <Text className="activity-subtitle text-xs">选一盒，拆开看看</Text>
        </View>

        <View className="series-toolbar">
          <View className="series-group">
            <View className="series-current">
              <Image className="series-icon" src={boxArt} mode="aspectFit" />
              <Text className="series-name text-sm">花境精灵</Text>
            </View>
            <Button
              className="series-switch text-xs"
              onClick={() => Taro.showToast({ title: '当前展示「花境精灵」系列', icon: 'none' })}
            >
              ▣ 换系列
            </Button>
          </View>
          <Button className="showcase-button text-xs" onClick={scrollCollection}>
            我的展柜
          </Button>
        </View>

        <View className="pack-showcase">
          <View className="pack-grid">
            {[0, 1, 2, 3, 4, 5].map(i => (
              <Button
                className="pack-button"
                key={i}
                disabled={active !== null}
                onClick={openBox}
              >
                <View className="pack-art">
                  <Image className="pack-image" src={boxArt} mode="aspectFit" />
                  <View
                    className="pack-foil"
                    style={{
                      maskImage: `url("${boxArt}")`,
                      WebkitMaskImage: `url("${boxArt}")`,
                    }}
                  />
                </View>
              </Button>
            ))}
          </View>
        </View>

        <View className="collection-panel" id="collection-panel">
          <View className="collection-heading">
            <Text className="collection-count text-xs">
              已收集 {inventory.length} / {cards.length}
            </Text>
            <Text className="probability-link text-xs" onClick={() => setProbability(true)}>
              升星与概率 ›
            </Text>
          </View>
          <View className="collection-list">
            {cards.map(card => {
              const hidden = card.rarity === 'SSS' && !collected.has(card.id)
              return (
                <View
                  className={`collection-thumb ${collected.has(card.id) ? 'is-collected' : ''} ${hidden ? 'hidden-thumb' : ''}`}
                  key={card.id}
                >
                  <Image className="collection-image" src={card.image} mode="aspectFill" />
                  <Text className={`rarity-badge text-xs rarity-${card.rarity.toLowerCase()}`}>{card.rarity}</Text>
                  {hidden ? <Text className="hidden-label text-xs">隐藏</Text> : null}
                </View>
              )
            })}
          </View>
          <Text className="collection-caption text-xs">6 款常规 · 1 款隐藏</Text>
        </View>
      </View>

      {probability ? (
        <View className="info-backdrop">
          <View className="probability-dialog">
            <Text className="dialog-kicker text-xs">COLLECTION GUIDE</Text>
            <Text className="dialog-title text-xl">升星与概率</Text>
            <Text className="dialog-copy text-xs">花境精灵系列共 7 款角色，包含 6 款常规款与 1 款隐藏款。</Text>
            <Text className="dialog-copy text-xs">收集不同角色可点亮对应图鉴。具体抽取概率以活动实际规则为准。</Text>
            <Button className="dialog-confirm text-sm" onClick={() => setProbability(false)}>
              知道了
            </Button>
          </View>
        </View>
      ) : null}

      {active ? (
        <View className="modal-backdrop">
          <View className="opening-stage">
            <Button className="modal-close text-2xl" onClick={() => setActive(null)}>
              ×
            </Button>
            <View className="stage-glow" />
            <Text className="opening-label text-xs">{phaseLabel}</Text>
            {phase === 'box' ? <Image className="revealed-box" src={boxArt} mode="aspectFit" /> : null}
            {phase !== 'box' ? (
              <View className="reveal-card">
                <View className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
                  <View className="card-face">
                    <Image className="card-face-image" src={cardBack} mode="aspectFill" />
                  </View>
                  <View className="card-face card-front">
                    <Image className="card-face-image" src={active.image} mode="aspectFill" />
                  </View>
                </View>
              </View>
            ) : null}
            {phase === 'result' ? (
              <View className="result-copy">
                <Text className="result-eyebrow text-xs">YOUR STAR IS HERE</Text>
                <Text className="result-title text-2xl">{active.name}</Text>
                <Text className="result-description text-xs">{active.description}</Text>
                <View className="result-actions">
                  <Button className="action-button action-ghost text-xs" onClick={share}>
                    分享这份星愿
                  </Button>
                  <Button className="action-button action-primary text-xs" onClick={() => setActive(null)}>
                    再选一个 ✦
                  </Button>
                </View>
              </View>
            ) : (
              <Text className="opening-hint text-xs">
                {phase === 'card' ? '轻轻翻开，看看你的专属星愿' : '正在拆开你的专属星愿…'}
              </Text>
            )}
          </View>
        </View>
      ) : null}
    </View>
  )
}
