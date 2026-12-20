function normalizeMessageSearchText(value) {
  return value.normalize("NFKC").toLocaleLowerCase();
}
function getSearchSourceSegments(text) {
  const IntlWithSegmenter = Intl;
  if (IntlWithSegmenter.Segmenter) {
    const segmenter = new IntlWithSegmenter.Segmenter(void 0, { granularity: "grapheme" });
    const segments2 = Array.from(segmenter.segment(text));
    return segments2.map((segment, index) => ({
      start: segment.index,
      end: segments2[index + 1]?.index ?? text.length,
      value: segment.segment
    }));
  }
  const segments = [];
  for (let sourceIndex = 0; sourceIndex < text.length; ) {
    const codePoint = text.codePointAt(sourceIndex);
    if (codePoint === void 0) break;
    const sourceChar = String.fromCodePoint(codePoint);
    const sourceEnd = sourceIndex + sourceChar.length;
    segments.push({ start: sourceIndex, end: sourceEnd, value: sourceChar });
    sourceIndex = sourceEnd;
  }
  return segments;
}
function createMessageSearchIndex() {
  let messages = [];
  const blocks = /* @__PURE__ */ new Map();
  return {
    update(update) {
      if (update.messages) messages = update.messages;
      for (const id of update.removedBlockIds) blocks.delete(id);
      for (const { id, content } of update.blocks) {
        if (blocks.get(id)?.content === content) continue;
        let normalizedText = "";
        if (content.trim()) {
          for (const segment of getSearchSourceSegments(content)) {
            normalizedText += normalizeMessageSearchText(segment.value);
          }
        }
        blocks.set(id, { content, normalizedText, query: null, count: 0 });
      }
    },
    find(query) {
      const normalizedQuery = normalizeMessageSearchText(query.trim());
      if (!normalizedQuery) return [];
      const textQuery = normalizeMessageSearchText(normalizedQuery.trim());
      if (!textQuery) return [];
      const matches = [];
      for (const message of messages) {
        let occurrenceIndex = 0;
        for (const blockId of message.blockIds) {
          const block = blocks.get(blockId);
          if (!block) continue;
          if (block.query !== textQuery) {
            let count = 0;
            let searchStart = 0;
            while (searchStart < block.normalizedText.length) {
              const start = block.normalizedText.indexOf(textQuery, searchStart);
              if (start < 0) break;
              searchStart = start + textQuery.length;
              count += 1;
            }
            block.query = textQuery;
            block.count = count;
          }
          for (let i = 0; i < block.count; i += 1) {
            matches.push({ messageId: message.messageId, occurrenceIndex: occurrenceIndex++ });
          }
        }
      }
      return matches;
    }
  };
}

const index = createMessageSearchIndex();
const workerScope = self;
workerScope.onmessage = ({ data }) => {
  try {
    index.update(data);
    workerScope.postMessage({ requestId: data.requestId, matches: index.find(data.query) });
  } catch (error) {
    workerScope.postMessage({
      requestId: data.requestId,
      error: error instanceof Error ? error.message : String(error)
    });
  }
};
