const principles = [
  [
    "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
    "Grounded in knowledge",
    "Drawing from recognised standards, industry frameworks, professional literature and established practices.",
  ],
  [
    "M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8ZM10 21h4",
    "Driven by curiosity",
    "Exploring overlooked questions rather than repeating familiar explanations.",
  ],
  [
    "M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3",
    "Practical by design",
    "Connecting technical concepts with business decisions, hypothetical scenarios and operational challenges.",
  ],
  [
    "M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    "Transparent by choice",
    "Open about AI-assisted research and writing, while recognising its limitations.",
  ],
];

export const writing = `<details class="writing" id="behind-the-insights">
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${principles[0][0]}"/></svg>Behind the Insights · How I use AI</summary>
<div class="writing-grid">
<div>
<h2>Behind the Insights: Learning, Curiosity and AI</h2>
<p>This space started with a simple idea: to learn something new about cybersecurity every day.</p>
<p>I built a customised AI-powered learning assistant with a curated collection of professional study materials, reference books, industry standards, research publications and technical resources. The idea was to explore one or two topics every day through practical scenarios and hypothetical case studies rather than just theoretical concepts.</p>
<p>Somewhere along the way, I thought, why not document these learnings and share them with others?</p>
<p>That's how this Insights section came together.</p>
<h3>How I curate the content</h3>
<p>I use AI-assisted research to explore existing industry discussions, identify relatively unexplored topics and connect concepts across recognised standards, frameworks and best practices.</p>
<p>The intention is not to repeat what's already available on LinkedIn or elsewhere, but to bring a different perspective to familiar problems and explore the practical challenges that exist between theory and implementation.</p>
<h3>The role of AI</h3>
<p>AI is an integral part of my research and writing process. I use it to explore ideas, generate content, structure articles, refine language and present complex concepts through practical examples and engaging storytelling.</p>
<p>My focus is on guiding the research, questioning the reasoning and making the content relevant, meaningful and accessible.</p>
<h3>Why I share</h3>
<p>For me, this initiative is as much about learning as it is about sharing. It encourages me to stay curious, explore subjects beyond my everyday responsibilities and continuously broaden my understanding of cybersecurity.</p>
<p>I don't write because I have all the answers. I write because there is always something more to learn.</p>
<p>And if something I learn along the way helps someone else, that's a good enough reason to keep going.</p>
<p><em>The articles published here reflect personal perspectives and AI-assisted research and writing. They are intended for educational purposes and do not represent the views of any current or former employer.</em></p>
<strong>Shovit Panigrahi</strong>
</div>
<aside><h3>What guides my writing</h3>
${principles.map(([path, title, text]) => `<p><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg><strong>${title}</strong>${text}</p>`).join("")}
</aside></div></details>`;
