import { useRef, useState } from "react";
import { View, Text, Image } from "@tarojs/components";
import { useCardTaro } from "@tarojs/taro";
import { navigateToMiniProgram } from "@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard";
import { CARD_ASSETS } from "@/assets/card-assets";
import {
  BOX_ITEMS,
  REGULAR_ITEMS,
  SERIES_NAME,
  SERIES_TOTAL,
  findBox,
  revealLabel,
  type BoxItem,
} from "@/lib/box";
import "./index.css";

const HIDDEN_RATE = 0.08;

function boxImage(item: BoxItem) {
  if (item.hidden) {
    return CARD_ASSETS.hidden;
  }
  const index = REGULAR_ITEMS.indexOf(item);
  return CARD_ASSETS.boxes[index < 0 ? 0 : index];
}

export default function IndexPage() {
  const taroRef = useRef<openCardTaro>();
  const [current, setCurrent] = useState<string>("");
  const [collected, setCollected] = useState<string[]>([]);
  const [tip, setTip] = useState("");
  const [jumping, setJumping] = useState(false);

  useCardTaro((taro) => {
    taroRef.current = taro;
  });

  const active = findBox(current);
  const hasResult = !!active;

  const markCollected = (id: string) => {
    setCollected((list) => (list.indexOf(id) >= 0 ? list : list.concat(id)));
  };

  const open = (id: string) => {
    setCurrent(id);
    markCollected(id);
    setTip("");
  };

  const draw = () => {
    if (hasResult) {
      setCurrent("");
      return;
    }
    const rest = REGULAR_ITEMS.filter((item) => collected.indexOf(item.id) < 0);
    if (Math.random() < HIDDEN_RATE) {
      const hidden = BOX_ITEMS.filter((item) => item.hidden)[0];
      setCurrent(hidden.id);
      markCollected(hidden.id);
      return;
    }
    const pool = rest.length > 0 ? rest : REGULAR_ITEMS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setCurrent(pick.id);
    markCollected(pick.id);
  };

  const goLanding = () => {
    const taro = taroRef.current;
    if (!taro || jumping) {
      return;
    }
    setJumping(true);
    const fallback = () => {
      setJumping(false);
      setTip("跳转没成功，再点一下");
    };
    try {
      Promise.resolve(
        navigateToMiniProgram(taro, {
          path: `pages/index/index?got=${active ? active.id : "S1"}`,
        }),
      )
        .then(() => {
          setJumping(false);
        })
        .catch(fallback);
    } catch {
      fallback();
    }
  };

  return (
    <View className="widget-root box-root">
      <View className="widget-header box-topbar">
        <View
          className="box-series"
          onClick={() => {
            setTip("本季只有花绒精灵这一个系列");
          }}
        >
          <Image className="box-series-thumb" src={CARD_ASSETS.boxes[0]} mode="aspectFit" />
          <Text className="box-series-name">{SERIES_NAME}</Text>
        </View>
        <Text className="box-progress">{`本次已收集 ${collected.length}/${SERIES_TOTAL}`}</Text>
      </View>

      <View
        className="widget-body box-body"
        __lynx_timing_flag="__lynx_timing_actual_fmp"
      >
        {hasResult && active ? (
          <View className="box-reveal">
            <View className="box-hero">
              <Image
                key={`hero-${active.id}`}
                className="box-hero-img"
                src={boxImage(active)}
                mode="aspectFit"
              />
              <View className={active.hidden ? "box-pedestal box-pedestal-hidden" : "box-pedestal"} />
            </View>
            <Text className={active.hidden ? "box-hero-name box-hero-name-hidden" : "box-hero-name"}>
              {`✦ ${revealLabel(active)}`}
            </Text>
            <Text className="box-hero-tone">{active.tone}</Text>
            <Text className="box-hero-line">{active.line}</Text>
          </View>
        ) : (
          <View className="box-stage">
            <Text className="box-subtitle">{tip ? tip : "选一盒，拆开看看"}</Text>
            <View className="box-grid">
              {[0, 1].map((rowIndex) => (
                <View
                  key={`row-${rowIndex}`}
                  className={rowIndex === 1 ? "box-grid-row box-grid-row-last" : "box-grid-row"}
                >
                  {REGULAR_ITEMS.slice(rowIndex * 3, rowIndex * 3 + 3).map((item, cellIndex) => (
                    <View
                      key={item.id}
                      className={[
                        "box-cell",
                        cellIndex === 2 ? "box-cell-last" : "",
                        collected.indexOf(item.id) >= 0 ? "box-cell-opened" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() => {
                        open(item.id);
                      }}
                    >
                      <Image className="box-cell-img" src={boxImage(item)} mode="aspectFit" />
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </View>
        )}
      </View>

      <View className="widget-footer box-footer">
        <View className="widget-primary-cta box-cta" onClick={draw}>
          <Text className="widget-primary-cta-text box-cta-text">
            {hasResult ? "再拆一盒" : "拆一盒"}
          </Text>
        </View>
        <View className="box-link" onClick={goLanding}>
          <Text className="box-link-text">
            {tip === "跳转没成功，再点一下" ? "跳转没成功，再点一下" : "我的展柜 · 看全部 7 款 ›"}
          </Text>
        </View>
      </View>
    </View>
  );
}
