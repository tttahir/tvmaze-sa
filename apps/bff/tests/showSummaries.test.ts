import assert from "node:assert/strict";
import test from "node:test";
import { tvMazeApi } from "lib/tvMaze/core/tvMazeApi.js";
import { createServers } from "./fixtures/createServers.ts";
import { shows } from "./fixtures/shows.ts";

test("search returns plain text summaries and caches the adapted shows", async (context) => {
  const summaries: [string | null, string | null][] = [
    [null, null],
    ["", null],
    [
      "<p>Hello <b>world</b> &amp; &#169; &nbsp; &#x1F680;</p>",
      "Hello world & © \u00a0 🚀",
    ],
    ["<p>First</p><p>Second<br>line</p>", "FirstSecondline"],
    ["<p>Broken <b>markup", "Broken markup"],
    ["<p>&lt;b&gt;Literal&lt;/b&gt; &amp;amp;</p>", "<b>Literal</b> &amp;"],
    ["<p>Before<!-- hidden -->after</p>", "Beforeafter"],
    ["<p>A<!-- hidden > <b>markup</b> -->B</p>", "AB"],
    ["<p title='1 > 0'>3 < 4 &amp; 5 > 2</p>", "3 < 4 & 5 > 2"],
    [
      "<head><title>Hidden</title></head><body>Visible<template>Hidden</template></body>",
      "Visible",
    ],
    ["<p>  Keep\n whitespace  </p>", "  Keep\n whitespace  "],
    ["<p>Line\r\nbreak\rhere</p>", "Line\nbreak\nhere"],
    ["<p></p>", ""],
  ];
  const search = context.mock.method(tvMazeApi, "searchShows", async () =>
    summaries.map(([summary], index) => ({
      score: 1,
      show: { ...shows[0], id: index + 1, summary },
    })),
  );
  const server = await createServers(context);

  const first = await server.search("query=summary-format&size=100");
  assert.deepEqual(
    first.items.map(({ summary }) => summary),
    summaries.map(([, expected]) => expected),
  );

  const cached = await server.search("query=summary-format&size=100");
  assert.deepEqual(cached, first);
  assert.equal(search.mock.callCount(), 1);
});
