<template>
  <div class="map-mode map-data-missing">
    <header class="map-mode-heading">
      <div>
        <strong>《史记》历史地图</strong>
        <span><i></i>正文联动接口 · 当前 {{ activeUnitLabel }}</span>
      </div>
      <button type="button" :aria-expanded="sourceOpen" @click="sourceOpen = !sourceOpen">
        <ShieldAlert :size="15" />
        缺失与门禁
        <ChevronDown :size="14" :class="{ open: sourceOpen }" />
      </button>
    </header>

    <section class="map-missing-state" aria-labelledby="map-missing-title">
      <div class="map-missing-seal" aria-hidden="true"><MapPinned :size="32" /></div>
      <p class="eyebrow">MAP DATA · NOT PUBLISHED</p>
      <h2 id="map-missing-title">当前段尚无审定历史地图</h2>
      <p>
        阅读位置已经可驱动地图场景，但本轮不会用现代底图、生成坐标或示意路线冒充秦汉史实。
      </p>
      <div class="map-follow-placeholder">
        <LocateFixed :size="15" />
        <span>正文已定位到 {{ activeUnitLabel }}</span>
        <strong>候选 {{ props.map?.chapter_candidate_count ?? 0 }} 项</strong>
      </div>
    </section>

    <section class="map-gap-ledger" aria-label="地图待补数据">
      <article v-for="item in missingItems" :key="item.label">
        <CircleDashed :size="16" />
        <div><strong>{{ item.label }}</strong><span>{{ item.detail }}</span></div>
        <em>待补</em>
      </article>
    </section>

    <Transition name="source-disclosure">
      <section v-if="sourceOpen" class="map-source-panel">
        <div class="source-row">
          <span>本轮状态</span>
          <div>
            <strong>缺失态已实装</strong>
            <small>{{ props.map?.warning || "只保留展示位与正文联动接口，没有发布任何地图图层。" }}</small>
          </div>
          <b class="confidence-medium">缺</b>
        </div>
        <div class="source-row">
          <span>启用门槛</span>
          <div>
            <strong>逐点来源 + 精度 + 时代 + 复核状态</strong>
            <small>具体场景需在事件阶段、人物到场与叙事锚点全部可追溯后启用。</small>
          </div>
          <b class="confidence-high">严</b>
        </div>
        <p class="source-warning">
          <Info :size="13" />
          地图缺口已登记；后续内容批次通过来源门禁后再启用。
        </p>
        <ul v-if="props.map?.missing_state.reasons.length" class="map-missing-reasons">
          <li v-for="reason in props.map.missing_state.reasons" :key="reason">{{ reason }}</li>
        </ul>
      </section>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  ChevronDown,
  CircleDashed,
  Info,
  LocateFixed,
  MapPinned,
  ShieldAlert,
} from "@lucide/vue";
import type { ShijiMapSummary } from "../../../services/api";

const props = defineProps<{
  activeUnitLabel: string;
  map?: ShijiMapSummary | null;
}>();

const sourceOpen = ref(true);
const missingItems = [
  { label: "正文场景锚点", detail: "阅读单元到地理场景、事件阶段的可追溯映射" },
  { label: "历史地名定位", detail: "时代、异名、坐标、误差范围与逐点来源" },
  { label: "审定历史底图", detail: "秦汉政区或地形图层、版本和使用许可" },
  { label: "事件动画脚本", detail: "人物到场、阶段顺序、争议与复核状态" },
];
</script>
