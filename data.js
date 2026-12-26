/* Roadmap data — transcribed from Learning-Roadmap-Dec2026-Jun2027.pdf */
window.ROADMAP = {
  meta: {
    title: "Learning Roadmap",
    period: "Dec 2026 → Jun 2027",
    owner: "Bishwojit Chhetri · B.Tech CSE",
    source: "Generated 23 Dec 2026",
  },

  stages: [
    {
      id: "setup",
      num: "01",
      title: "Setup & habits",
      tag: "this week · 1 day",
      groups: [
        {
          items: [
            { id: "s01-log", text: "Learning log: one file per day, 3 lines (what, stuck on, next)", status: [] },
            { id: "s01-failfirst", text: "20-minute fail-first rule before reading any solution", status: [] },
            { id: "s01-review", text: "Sunday 15-minute review of the week", status: [] },
          ],
        },
      ],
    },

    {
      id: "languages",
      num: "02",
      title: "Languages",
      groups: [
        {
          title: "2A · Python",
          items: [
            { id: "s02-py-syntax", text: "Syntax, types, control flow, functions", status: ["DONE"] },
            { id: "s02-py-collections", text: "list / dict / set / tuple + Big-O of each", status: ["REVIEW"] },
            { id: "s02-py-oop", text: "OOP, dunder methods, dataclasses", status: ["DONE", "REVIEW"] },
            { id: "s02-py-types", text: "Type hints, Optional, generics, Protocol", status: ["REVIEW"] },
            { id: "s02-py-advanced", text: "Decorators, generators, context managers", status: ["NEW"] },
            { id: "s02-py-async", text: "asyncio, event loop, blocking vs non-blocking", status: ["REVIEW"] },
            { id: "s02-py-packaging", text: "Packaging (venv, pyproject.toml, pip)", status: ["NEW"] },
          ],
          doneWhen: "You can write a decorator and a generator from scratch and explain why requests.get() blocks an async FastAPI route.",
          resources: "Official Python tutorial · Fluent Python (ch. 1–7, 14–17)",
        },
        {
          title: "2B · JavaScript / TypeScript",
          items: [
            { id: "s02-js-es6", text: "ES6+: let/const, arrows, destructuring, modules", status: ["DONE"] },
            { id: "s02-js-async", text: "Promises, async/await, microtask queue", status: ["REVIEW"] },
            { id: "s02-js-dom", text: "DOM, fetch, events", status: ["DONE"] },
            { id: "s02-js-ts", text: "TS: types, interfaces, narrowing, generics basics, strict mode", status: ["REVIEW"] },
          ],
          doneWhen: "One React component in Progress Tracker compiles under strict with zero any.",
          resources: "MDN JavaScript guide · TypeScript Handbook",
        },
      ],
    },

    {
      id: "cs-core",
      num: "03",
      title: "CS core",
      groups: [
        {
          title: "3A · DSA",
          tag: "daily · longest-running track",
          focus: true,
          items: [
            { id: "s03-dsa-daily", text: "2 problems/day, 5 days/week (NeetCode 150)", status: [] },
            { id: "s03-dsa-redo", text: "Every failure goes on a \"redo\" list; redo it 3 days later", status: [] },
            { id: "s03-dsa-p1", heading: "Patterns — in order", text: "Arrays / strings", status: [] },
            { id: "s03-dsa-p2", text: "Hashing", status: [] },
            { id: "s03-dsa-p3", text: "Two pointers", status: [] },
            { id: "s03-dsa-p4", text: "Sliding window", status: [] },
            { id: "s03-dsa-p5", text: "Stack / queue", status: [] },
            { id: "s03-dsa-p6", text: "Binary search", status: [] },
            { id: "s03-dsa-p7", text: "Linked lists", status: [] },
            { id: "s03-dsa-p8", text: "Trees / BST", status: [] },
            { id: "s03-dsa-p9", text: "Heaps", status: [] },
            { id: "s03-dsa-p10", text: "Graphs (BFS / DFS / topological)", status: [] },
            { id: "s03-dsa-p11", text: "Backtracking", status: [] },
            { id: "s03-dsa-p12", text: "Dynamic programming", status: [] },
          ],
          doneWhen: "A random Medium takes ≤ 30 min and you can state the pattern before coding it.",
          resources: "NeetCode 150",
        },
        {
          title: "3B · SQL & DBMS",
          items: [
            { id: "s03-sql-queries", text: "Joins, aggregation, subqueries, window functions", status: ["REVIEW"] },
            { id: "s03-sql-internals", text: "Indexes (B-tree, when they are ignored), normalization, transactions/isolation", status: ["REVIEW"] },
          ],
          doneWhen: "You can EXPLAIN ANALYZE a slow query and fix it.",
          resources: "LeetCode SQL 50",
        },
        {
          title: "3C · OS & networks",
          tag: "interview basics only",
          items: [
            { id: "s03-os", text: "Process vs thread, memory basics, file descriptors", status: ["NEW"] },
            { id: "s03-net", text: "TCP/IP, DNS, HTTPS/TLS handshake, HTTP/1.1 vs 2", status: ["NEW"] },
          ],
          doneWhen: "You can narrate \"what happens when you open a URL\" in 2 minutes.",
        },
      ],
    },

    {
      id: "backend",
      num: "04",
      title: "Backend engineering",
      tag: "focus",
      focus: true,
      groups: [
        {
          items: [
            { id: "s04-rest", text: "REST design: resources, verbs, status codes, pagination, idempotency", status: ["DONE", "REVIEW"] },
            { id: "s04-fastapi", text: "FastAPI: routers, Pydantic, dependencies, middleware, error handling", status: ["DONE"] },
            { id: "s04-django", text: "Django / DRF: models, serializers, viewsets, admin", status: ["DONE"] },
            { id: "s04-auth", text: "Auth: hashing, JWT + refresh rotation, sessions, OAuth basics", status: ["DONE", "REVIEW"] },
            { id: "s04-testing", text: "Testing: pytest fixtures, mocking, TestClient, coverage ≥ 70%", status: ["REVIEW", "FOCUS"] },
            { id: "s04-logging", text: "Logging & observability: structured logs, metrics (Prometheus)", status: ["NEW"] },
            { id: "s04-jobs", text: "Background jobs: Redis queues, ARQ / Celery", status: ["DONE"] },
            { id: "s04-caching", text: "Caching: patterns, invalidation", status: ["NEW"] },
            { id: "s04-sysdesign", text: "System design: load balancers, rate limiting, queues, CAP, caching layers", status: ["NEW"], note: "from March" },
          ],
          doneWhen: "CI runs tests on every push in your flagship repo and you can whiteboard Sewa Tracker's architecture in 5 minutes.",
        },
      ],
    },

    {
      id: "databases",
      num: "05",
      title: "Databases",
      groups: [
        {
          items: [
            { id: "s05-postgres", text: "PostgreSQL: schema design, constraints, migrations (Alembic)", status: ["DONE", "REVIEW"] },
            { id: "s05-redis", text: "Redis: cache / session / queue patterns", status: ["DONE"] },
            { id: "s05-vector", text: "ChromaDB + embeddings + ANN search", status: ["DONE"] },
          ],
          doneWhen: "You can argue why Postgres vs Mongo vs a vector DB for a given feature.",
        },
      ],
    },

    {
      id: "frontend",
      num: "06",
      title: "Frontend",
      tag: "minimum viable",
      groups: [
        {
          items: [
            { id: "s06-react", text: "React 19 components / hooks", status: ["DONE"] },
            { id: "s06-next", text: "Next.js App Router basics — you own portfolio-27", status: ["NEW"] },
            { id: "s06-tailwind", text: "Tailwind", status: ["DONE"] },
            { id: "s06-a11y", text: "Accessibility basics", status: ["NEW"] },
          ],
          doneWhen: "A typed Next.js form posts to your FastAPI backend and handles errors.",
        },
      ],
    },

    {
      id: "ai-ml",
      num: "07",
      title: "AI / ML",
      tag: "focus · your differentiator",
      focus: true,
      groups: [
        {
          items: [
            { id: "s07-numpy", text: "NumPy / pandas", status: ["DONE", "REVIEW"] },
            { id: "s07-ml", text: "ML basics: train/test split, overfitting, metrics, sklearn", status: ["REVIEW"] },
            { id: "s07-math", text: "Math: linear algebra, probability, gradients (light)", status: ["NEW"] },
            { id: "s07-pytorch", text: "PyTorch: tensors, training loop", status: ["NEW"] },
            { id: "s07-nlp", text: "NLP: tokenization, embeddings, transformer 101", status: ["REVIEW"] },
            { id: "s07-rag", text: "RAG: chunking, hybrid search, rerank, citations", status: ["DONE"] },
            { id: "s07-evals", text: "Evals: RAGAS, before/after reports", status: ["FOCUS"], note: "next" },
            { id: "s07-agents", text: "Agents, tool use, MCP servers", status: ["FOCUS"], note: "next" },
            { id: "s07-finetune", text: "Fine-tuning (LoRA)", status: ["NEW"], note: "later" },
          ],
          doneWhen: "Your RAG app publishes an eval table (faithfulness / relevancy / precision) showing a change you made that improved them.",
        },
      ],
    },

    {
      id: "devops",
      num: "08",
      title: "DevOps & shipping",
      groups: [
        {
          items: [
            { id: "s08-docker", text: "Docker: images, compose, multi-stage", status: ["FOCUS"] },
            { id: "s08-ci", text: "GitHub Actions CI", status: ["NEW", "FOCUS"] },
            { id: "s08-linux", text: "Linux shell + SSH basics", status: ["NEW"] },
            { id: "s08-deploy", text: "Deployments: Render, Vercel, secrets management", status: ["DONE"] },
          ],
          doneWhen: "Every pinned repo redeploys itself on push.",
        },
      ],
    },

    {
      id: "interview",
      num: "09",
      title: "Interview mastery",
      tag: "Feb → May",
      groups: [
        {
          items: [
            { id: "s09-patterns", text: "DSA pattern sheet + timed sets", status: [] },
            { id: "s09-mocks", text: "Mock interviews, 2/week from February", status: [] },
            { id: "s09-design", text: "System design: 1 case/week (rate limiter, URL shortener, feed, payments)", status: [] },
            { id: "s09-star", text: "STAR stories: 3-minute pitch of your two best projects", status: [] },
            { id: "s09-resume", text: "Resume + LinkedIn polish", status: [] },
          ],
        },
      ],
    },

    {
      id: "career",
      num: "10",
      title: "Career",
      tag: "Mar → Jun",
      groups: [
        {
          items: [
            { id: "s10-oss", text: "Open source: 5 merged PRs", status: [] },
            { id: "s10-blog", text: "Blog: 3 posts max", status: [] },
            { id: "s10-apps", text: "Applications: 15–25/month, referrals first", status: [] },
            { id: "s10-referrals", text: "Referral network: seniors, alumni, LinkedIn", status: [] },
          ],
        },
      ],
    },

    {
      id: "map",
      num: "11",
      title: "Six-month map",
      tag: "Jan → Jun",
      groups: [
        {
          items: [
            { id: "s11-jan", text: "Jan — Setup → 3-week language sweep + DSA daily + flagship CI/tests", status: [] },
            { id: "s11-feb", text: "Feb — DSA trees/graphs + mock interviews + demo video + 2 blog posts", status: [] },
            { id: "s11-mar", text: "Mar — DSA DP + OSS PRs + applications start + system design + MCP project", status: [] },
            { id: "s11-apr", text: "Apr — DSA review/contests + 5 OSS PRs + LoRA fine-tune + interviews", status: [] },
            { id: "s11-may", text: "May — Applications peak + mocks + design cases + NEPSE market note", status: [] },
            { id: "s11-jun", text: "Jun — Review only + final polish + interview loops", status: [] },
          ],
        },
      ],
    },
  ],

  budget: {
    title: "Weekly time budget",
    total: "~30 h / week",
    rows: [
      { label: "DSA + interview prep", pct: 40, hours: "~12 h", opacity: 0.92 },
      { label: "Flagship + open source", pct: 25, hours: "~7 h", opacity: 0.72 },
      { label: "ML depth", pct: 20, hours: "~6 h", opacity: 0.52 },
      { label: "Writing / LinkedIn", pct: 10, hours: "~3 h", opacity: 0.36 },
      { label: "Applications (from March)", pct: 5, hours: "~2 h", opacity: 0.24 },
    ],
  },

  rules: {
    cut: ["blog", "ML depth", "system design"],
    never: ["the daily DSA habit", "applications", "the flagship demo"],
  },

  selfCheck: [
    { q: "Why does <code>await requests.get(...)</code> still block the event loop?" },
    { q: "When does a B-tree index not get used?" },
    { q: "What's the difference between <code>Promise.all</code> and sequential <code>await</code>?" },
    { q: "Why is <code>[[]] * 3</code> dangerous in Python?" },
  ],
};
