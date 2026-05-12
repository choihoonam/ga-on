async function startStream() {
  const res = await fetch("/api/chat/stream", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "hello" }),
  });

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  const htmlComp = $w.getComponentById("mdView");

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value);
    htmlComp.setHTML(marked.parse(buffer));

    // ⚡ 자동 스크롤
    setTimeout(() => {
      const el = htmlComp.getDom();
      el.scrollTop = el.scrollHeight;
    }, 10);
  }
}

//Content-Type: text/event-stream
const response = await fetch("/api/chat/sse");

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { value, done } = await reader.read();
  if (done) break;

  const text = decoder.decode(value);
  const lines = text.split("\n\n");

  lines.forEach((line) => {
    if (line.startsWith("data:")) {
      const md = line.replace("data:", "").trim();
      const html = marked.parse(md);
      $w.getComponentById("mdView").setHTML(html);
    }
  });
}

//확인 용도
async function mockStreamTest() {
  const markdownLines = [
    "# 스트리밍 테스트\n",
    "첫 번째 문장입니다.\n",
    "\n",
    "## 리스트\n",
    "- 항목 1\n",
    "- 항목 2\n",
    "\n",
    "## 코드 예시\n",
    "```javascript\nconsole.log('hello');\n```\n",
    "\n",
    "> 인용문 출력\n",
    "\n",
    "### 마지막 문장...\n",
  ];

  let buffer = "";
  const htmlComp = $w.getComponentById("mdView");

  for (const line of markdownLines) {
    buffer += line;

    // Markdown → HTML
    const html = marked.parse(buffer);

    // WebSquare 컴포넌트 HTML 업데이트
    htmlComp.setHTML(html);

    // ⚡ 자동 스크롤 기능 (핵심)
    setTimeout(() => {
      const el = htmlComp.getDom();
      el.scrollTop = el.scrollHeight;
    }, 10);

    await new Promise((r) => setTimeout(r, 300));
  }
}
