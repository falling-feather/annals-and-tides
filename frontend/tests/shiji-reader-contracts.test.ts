import assert from "node:assert/strict";
import test from "node:test";

import {
  attachNavigationToPassage,
  entriesForVolume,
  normalizeMapScene,
  normalizeMapSummary,
  normalizeShijiNavigation,
  normalizeShijiPassage,
} from "../src/services/shiji-reader-contracts.ts";
import {
  clearShijiReaderCache,
  getShijiReaderPassage,
  getShijiMapScene,
  normalizeShijiMapApiPath,
} from "../src/services/shiji-reader-client.ts";
import {
  applicationReadyManifest,
  applicationReadyPassage,
  b01ApplicationChapter,
  b01ApplicationManifest,
  b01CompactApplicationChapter,
  fixtureEventCardScene,
  fixtureMapMissing,
  fixturePointScene,
} from "./fixtures/application-ready-payload.ts";

test("normalizes an application-ready manifest to a 130-volume lazy catalog", () => {
  const navigation = normalizeShijiNavigation(applicationReadyManifest);

  assert.equal(navigation.totalVolumes, 130);
  assert.equal(navigation.volumes.length, 130);
  assert.equal(navigation.volumes[0]?.title, "五帝本纪");
  assert.equal(navigation.volumes[129]?.title, "太史公自序");
  assert.equal(navigation.volumes[64]?.available, false);
  assert.equal(entriesForVolume(navigation, 1)[0]?.passage_id, "fixture-passage-001");
  assert.equal(navigation.applicationStatus.label, "AI整理 / 人类未校");
  assert.equal(navigation.applicationStatus.isApplicationReady, true);
});

test("normalizes sentence layers, translations, pages, and reader state", () => {
  const passage = normalizeShijiPassage(applicationReadyPassage, "fixture-passage-001");

  assert.equal(passage.passage.id, "fixture-passage-001");
  assert.equal(passage.current_version.id, "fixture-primary");
  assert.deepEqual(passage.current_version.page_ids, ["fixture-page-001", "fixture-page-002"]);
  assert.equal(passage.chapter_runtime?.sentences[0]?.punctuated_text, "黃帝者，少典之子。");
  assert.equal(passage.chapter_runtime?.sentences[0]?.simplified_text, "黄帝者，少典之子。");
  assert.equal(passage.chapter_runtime?.sentences[0]?.translation, "黄帝是少典的儿子。");
  assert.equal(passage.reader_sequence, undefined);
  assert.equal((passage as typeof passage & { application_status?: { label: string } }).application_status?.label, "AI整理 / 人类未校");
});

test("attaches continuous reader navigation without waiting for full passage payload", () => {
  const navigation = normalizeShijiNavigation(applicationReadyManifest);
  const passage = normalizeShijiPassage(applicationReadyPassage, "fixture-passage-001");
  const attached = attachNavigationToPassage(passage, navigation);

  assert.equal(attached.reader_sequence?.position, 1);
  assert.equal(attached.reader_sequence?.total, 2);
  assert.equal(attached.reader_sequence?.volume.number, 1);
  assert.equal(attached.reader_sequence?.next?.passage_id, "fixture-passage-130");
});

test("normalizes the B01 application manifest and chapter endpoints", () => {
  const navigation = normalizeShijiNavigation(b01ApplicationManifest);
  assert.equal(navigation.source, "application");
  assert.equal(navigation.volumes[12]?.title, "三代世表第一");
  assert.equal(entriesForVolume(navigation, 13)[0]?.passage_id, "shiji-juan-013-c001");

  const passage = normalizeShijiPassage(b01ApplicationChapter, "shiji-juan-013-c001");
  assert.equal(passage.passage.volume_id, "shiji-juan-013");
  assert.equal(passage.passage.title, "太史公序三代世表");
  assert.equal(passage.current_version.id, "fixture-baina");
  assert.deepEqual(passage.current_version.page_ids, ["fixture-page-013"]);
  assert.equal(passage.chapter_runtime?.sections?.[0]?.section_id, "fixture-section-001");
  assert.equal(passage.entities?.[0]?.display_name, "太史公");
  assert.equal(passage.highlights[0]?.target_id, "fixture-person-001");
});

test("orders document pages by sentence evidence and keeps exact page indexes", () => {
  const passage = normalizeShijiPassage({
    volume: b01ApplicationChapter.volume,
    chapter: {
      ...b01ApplicationChapter.chapter,
      source_anchors: [
        { source_span_id: "source-a", page_id: "page-a-01", version_id: "version-a" },
        { source_span_id: "source-a-unused", page_id: "page-a-02", version_id: "version-a" },
        { source_span_id: "source-b", page_id: "page-b-07", version_id: "version-b" },
      ],
      sentences: [
        { ...b01ApplicationChapter.chapter.sentences[0], sentence_id: "sentence-a", source_span_ids: ["source-a"] },
        { ...b01ApplicationChapter.chapter.sentences[0], sentence_id: "sentence-b", source_span_ids: ["source-b"] },
        { ...b01ApplicationChapter.chapter.sentences[0], sentence_id: "sentence-a-repeat", source_span_ids: ["source-a"] },
      ],
    },
  }, "fixture-mixed-sources");

  assert.deepEqual(passage.current_version.page_ids, ["page-a-01", "page-b-07"]);
  assert.equal(passage.current_version.id, "application-primary");
  assert.equal(passage.current_version.name, "应用正文 · 多版本来源书影");
  assert.deepEqual(
    passage.chapter_runtime?.sentences.map((sentence) => sentence.page_index),
    [0, 1, 0],
  );
});

test("normalizes compact knowledge entities and keeps candidate fallback uncertain", () => {
  const passage = normalizeShijiPassage(b01CompactApplicationChapter, "fixture-chapter-compact");
  const entity = passage.entities?.find((item) => item.id === "fixture-entity-compact");
  assert.equal(entity?.name, "夹具人物");
  assert.equal(entity?.status, "confirmed");
  assert.equal(entity?.facts[0]?.field, "身份");
  assert.equal(entity?.facts[0]?.value, "测试人物");
  assert.equal(passage.chapter_runtime?.knowledge?.availability, "available");
  assert.deepEqual(passage.chapter_runtime?.knowledge?.entity_ids, ["fixture-entity-compact"]);
  assert.equal(passage.chapter_runtime?.knowledge?.unresolved_mention_count, 1);

  const candidateOnly = normalizeShijiPassage({
    ...b01CompactApplicationChapter,
    entities: [],
  }, "fixture-chapter-candidate");
  assert.equal(candidateOnly.entities?.length, 1);
  assert.equal(candidateOnly.entities?.[0]?.id, "fixture-entity-candidate");
  assert.notEqual(candidateOnly.entities?.[0]?.status, "confirmed");
});

test("normalizes missing map state and curated scene summaries", () => {
  const missing = normalizeMapSummary(fixtureMapMissing);
  assert.equal(missing?.availability, "missing");
  assert.equal(missing?.chapter_candidate_count, 3);
  assert.deepEqual(missing?.missing_state.reasons, ["缺少场景来源链", "点位尚未人工复核"]);

  const passage = normalizeShijiPassage(b01CompactApplicationChapter, "fixture-chapter-compact");
  const map = passage.chapter_runtime?.historical_map;
  assert.equal(map?.availability, "available");
  assert.equal(map?.curated_scenes[0]?.api_path, "/api/v1/reader/books/shiji/maps/scenes/fixture-event-scene");
  assert.equal(map?.curated_scenes[1]?.render_mode, "point_only");
});

test("preserves event_card_only scene detail without inventing map geometry", () => {
  const scene = normalizeMapScene(fixtureEventCardScene);
  assert.equal(scene.render_mode, "event_card_only");
  assert.equal(scene.timeline[0]?.label, "夹具事件");
  assert.equal(scene.place_points.length, 0);
  assert.deepEqual(scene.routes, []);
  assert.deepEqual(scene.historical_boundaries, []);
  assert.deepEqual(scene.force_ranges, []);
});

test("keeps only explicitly renderable points with geometry and CRS", () => {
  const scene = normalizeMapScene(fixturePointScene);
  const trusted = scene.place_points.filter((point) =>
    point.renderable
    && point.geometry?.type === "Point"
    && point.crs
    && (point.geometry.coordinates?.length ?? 0) >= 2,
  );
  assert.equal(trusted.length, 1);
  assert.equal(trusted[0]?.point_id, "fixture-point-valid");
  assert.equal(scene.place_points[1]?.renderable, false);
  assert.equal(scene.place_points[1]?.geometry, null);
  assert.equal(scene.place_points[1]?.crs, "");
  assert.deepEqual(scene.routes, []);
  assert.deepEqual(scene.historical_boundaries, []);
  assert.deepEqual(scene.force_ranges, []);
});

test("lazy map scene loading strips an existing API prefix and caches the detail request", async () => {
  assert.equal(
    normalizeShijiMapApiPath("/api/v1/reader/books/shiji/maps/scenes/fixture-event-scene"),
    "/reader/books/shiji/maps/scenes/fixture-event-scene",
  );
  assert.equal(
    normalizeShijiMapApiPath("/reader/books/shiji/maps/scenes/fixture-event-scene"),
    "/reader/books/shiji/maps/scenes/fixture-event-scene",
  );

  const originalFetch = globalThis.fetch;
  const requestedUrls: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    requestedUrls.push(String(input));
    return new Response(JSON.stringify(fixtureEventCardScene), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;
  try {
    clearShijiReaderCache();
    const first = await getShijiMapScene("/api/v1/reader/books/shiji/maps/scenes/fixture-event-scene");
    const second = await getShijiMapScene("/reader/books/shiji/maps/scenes/fixture-event-scene");
    assert.equal(first.scene_id, "fixture-event-scene");
    assert.equal(second.scene_id, "fixture-event-scene");
    assert.equal(requestedUrls.length, 1);
    assert.equal(
      requestedUrls[0],
      "http://127.0.0.1:8000/api/v1/reader/books/shiji/maps/scenes/fixture-event-scene",
    );
    assert.equal(requestedUrls[0]?.includes("/api/v1/api/v1/"), false);
  } finally {
    clearShijiReaderCache();
    globalThis.fetch = originalFetch;
  }
});

test("loads legacy colon chapter ids through the direct application endpoint", async () => {
  const originalFetch = globalThis.fetch;
  const requestedUrls: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    requestedUrls.push(String(input));
    return new Response(JSON.stringify(b01ApplicationChapter), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;
  try {
    clearShijiReaderCache();
    await getShijiReaderPassage("shiji-juan-130:chapter:004");
    assert.equal(requestedUrls.length, 1);
    assert.equal(
      requestedUrls[0],
      "http://127.0.0.1:8000/api/v1/reader/books/shiji/volumes/shiji-juan-130/chapters/shiji-juan-130%3Achapter%3A004",
    );
  } finally {
    clearShijiReaderCache();
    globalThis.fetch = originalFetch;
  }
});
