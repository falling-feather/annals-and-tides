export const applicationReadyManifest = {
  schema_version: "shihai.shiji.application-manifest.v1",
  status: "application_ready",
  book_id: "shiji",
  book_title: "史记",
  manifest_id: "fixture-application-manifest",
  total_volumes: 130,
  total_passages: 2,
  publication: {
    ai_status: "AI初筛完成",
    human_status: "人类待检查",
    stages: [],
  },
  volumes: [
    {
      id: "shiji-volume-001",
      volume_no: 1,
      title: "五帝本纪",
      chapter_type: "本纪",
      status: "application_ready",
      entries: [
        {
          passage_id: "fixture-passage-001",
          sequence: 1,
          title: "黄帝",
          chapter_id: "fixture-chapter-001",
          chapter_title: "五帝本纪",
          chapter_type: "本纪",
          available_versions: [{ id: "fixture-primary", name: "应用文本", current: true }],
        },
      ],
    },
    {
      id: "shiji-volume-130",
      volume_no: 130,
      title: "太史公自序",
      chapter_type: "列传",
      status: "application_ready",
      entries: [
        {
          passage_id: "fixture-passage-130",
          sequence: 2,
          title: "太史公自序",
          chapter_id: "fixture-chapter-130",
          chapter_title: "太史公自序",
          chapter_type: "列传",
          available_versions: [{ id: "fixture-primary", name: "应用文本", current: true }],
        },
      ],
    },
  ],
};

export const applicationReadyPassage = {
  application_status: "application_ready",
  passage: {
    id: "fixture-passage-001",
    book_id: "shiji",
    volume_id: "shiji-volume-001",
    title: "黄帝",
    sort_order: 1,
    previous_id: null,
    next_id: "fixture-passage-130",
  },
  current_version: {
    id: "fixture-primary",
    name: "应用文本",
    page_ids: ["fixture-page-001", "fixture-page-002"],
  },
  sentences: [
    {
      sentence_id: "fixture-passage-001--s000001",
      raw_start: 0,
      raw_end: 4,
      punctuated_traditional: "黃帝者，少典之子。",
      simplified: "黄帝者，少典之子。",
      translation: "黄帝是少典的儿子。",
      page_index: 0,
    },
  ],
  pages: [{ page_id: "fixture-page-001" }, { page_id: "fixture-page-002" }],
  entities: [],
  highlights: [],
};

export const b01ApplicationManifest = {
  schema_version: 1,
  artifact_type: "shiji_application_manifest",
  book_id: "shiji",
  expected_volume_count: 130,
  available_volume_count: 1,
  application_status: "partial",
  publication: {
    state: "application_ready",
    ai_status: "AI初筛完成",
    human_status: "人类待检查",
  },
  volumes: [
    {
      volume_id: "shiji-juan-013",
      juan_no: 13,
      title_traditional: "三代世表第一",
      title_simplified: "三代世表第一",
      status: "reader_available",
      runtime_path: "volumes/shiji-juan-013.json",
      chapters: [
        {
          chapter_id: "shiji-juan-013-c001",
          title_traditional: "太史公序三代世表",
          title_simplified: "太史公序三代世表",
        },
      ],
    },
  ],
};

export const b01ApplicationChapter = {
  volume: {
    volume_id: "shiji-juan-013",
    juan_no: 13,
    title_traditional: "三代世表第一",
    title_simplified: "三代世表第一",
    publication: {
      state: "application_ready",
      ai_status: "AI初筛完成",
      human_status: "人类待检查",
    },
  },
  chapter: {
    chapter_id: "shiji-juan-013-c001",
    title_traditional: "太史公序三代世表",
    title_simplified: "太史公序三代世表",
    sections: [{ section_id: "fixture-section-001", section_type: "prose" }],
    source_anchors: [{ source_span_id: "fixture-span-001", page_id: "fixture-page-013", version_id: "fixture-baina" }],
    sentences: [
      {
        sentence_id: "shiji-juan-013-c001-s001",
        raw_ocr: "太史公曰三代之記尚矣",
        traditional: "太史公曰：三代之記尚矣。",
        simplified: "太史公曰：三代之记尚矣。",
        translation: "太史公说：三代的记载已经久远了。",
        source_span_ids: ["fixture-span-001"],
        entity_mentions: [{ mention_id: "fixture-mention-001", entity_id: "fixture-person-001", surface: "太史公", start: 0, end: 3 }],
      },
    ],
  },
  entities: [
    {
      candidate_id: "fixture-person-001",
      type: "person",
      surface: "太史公",
      confidence: 0.9,
      status: "candidate",
      source_span_ids: ["fixture-span-001"],
    },
  ],
};

export const b01CompactApplicationChapter = {
  volume: {
    volume_id: "fixture-volume-compact",
    juan_no: 1,
    title_traditional: "夹具卷",
    title_simplified: "夹具卷",
  },
  chapter: {
    chapter_id: "fixture-chapter-compact",
    title_traditional: "夹具篇",
    title_simplified: "夹具篇",
    knowledge: {
      availability: "available",
      warning: null,
      dictionary: { path: "fixtures/entities.json", sha256: "fixture-entities-sha" },
      entity_ids: ["fixture-entity-compact"],
      mention_ids: ["fixture-mention-compact"],
      unresolved: 1,
      ai_status: "AI整理完成",
      human_status: "人类未校",
    },
    historical_map: {
      availability: "available",
      warning: null,
      coverage_state: "curated",
      chapter_candidate_count: 2,
      curated_scenes: [
        {
          scene_id: "fixture-event-scene",
          title: "夹具事件卡场景",
          render_ready: true,
          render_mode: "event_card_only",
          human_status: "人类未校",
          api_path: "/api/v1/reader/books/shiji/maps/scenes/fixture-event-scene",
        },
        {
          scene_id: "fixture-point-scene",
          title: "夹具点位场景",
          render_ready: true,
          render_mode: "point_only",
          human_status: "人类待检查",
          api_path: "/api/v1/reader/books/shiji/maps/scenes/fixture-point-scene",
        },
      ],
      missing_state: { reasons: [], curation_states: [] },
    },
    sentences: [
      {
        sentence_id: "fixture-sentence-compact",
        traditional: "夹具正文。",
        simplified: "夹具正文。",
        translation: "夹具译文。",
      },
    ],
  },
  entities: [
    {
      entity_id: "fixture-entity-compact",
      name: "夹具人物",
      type: "person",
      summary: "用于合同测试的紧凑实体。",
      facts: [
        {
          label: "身份",
          value: "测试人物",
          source_ref_ids: ["fixture-source-entity"],
          confidence: 0.8,
          status: "confirmed",
        },
      ],
      source_ref_ids: ["fixture-source-entity"],
      ai_status: "AI整理完成",
      human_status: "人类已校",
    },
  ],
  entity_candidates: [
    {
      candidate_id: "fixture-entity-candidate",
      surface: "待检查词",
      type: "place",
      confidence: 0.4,
      status: "candidate",
    },
  ],
};

export const fixtureMapMissing = {
  availability: "missing",
  warning: "当前章尚无通过门禁的地图场景。",
  chapter_candidate_count: 3,
  curated_scenes: [],
  missing_state: {
    reasons: ["缺少场景来源链", "点位尚未人工复核"],
    curation_states: ["pending"],
  },
};

export const fixtureEventCardScene = {
  scene_id: "fixture-event-scene",
  title: "夹具事件卡场景",
  summary: "用于测试事件卡渲染的合成场景。",
  render_ready: true,
  render_mode: "event_card_only",
  human_status: "人类未校",
  readiness_reason: "只有事件时间线通过门禁。",
  valid_time: {
    original_label: "测试年代",
    proleptic_year_start: -200,
    proleptic_year_end: -199,
    precision: "year",
    confidence: "medium",
    source_ids: ["fixture-source-event"],
  },
  timeline: [
    {
      event_id: "fixture-event-001",
      order: 1,
      label: "夹具事件",
      time: {
        original_label: "测试年代",
        precision: "year",
        confidence: "medium",
        source_ids: ["fixture-source-event"],
      },
      anchor_ids: ["fixture-anchor-001"],
      place_point_ids: [],
      source_ids: ["fixture-source-event"],
      confidence: "medium",
      spatial_effect: "none",
    },
  ],
  place_points: [],
  source_ids: ["fixture-source-event"],
  historical_boundaries: [],
  routes: [],
  force_ranges: [],
  unresolved: [],
};

export const fixturePointScene = {
  scene_id: "fixture-point-scene",
  title: "夹具点位场景",
  summary: "用于测试可信点位门禁的合成场景。",
  render_ready: true,
  render_mode: "point_only",
  human_status: "人类待检查",
  readiness_reason: "仅保留明确坐标参考系的点位。",
  valid_time: {
    original_label: "测试年代",
    precision: "approximate",
    confidence: "low",
    source_ids: ["fixture-source-point"],
  },
  timeline: [],
  place_points: [
    {
      point_id: "fixture-point-valid",
      label: "可信点",
      historical_name: "可信点",
      geometry: { type: "Point", coordinates: [116.4, 39.9] },
      crs: "EPSG:4326",
      geometry_role: "place",
      renderable: true,
      source_ids: ["fixture-source-point"],
      confidence: { overall: "medium" },
    },
    {
      point_id: "fixture-point-invalid",
      label: "待核点",
      historical_name: "待核点",
      geometry: null,
      crs: "",
      geometry_role: "place",
      renderable: false,
      source_ids: [],
      confidence: {},
    },
  ],
  source_ids: ["fixture-source-point"],
  historical_boundaries: [],
  routes: [],
  force_ranges: [],
  unresolved: [],
};
