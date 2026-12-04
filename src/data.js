// Research findings data. Every claim carries the source link that supports it.
// Tag [inference] marks a conclusion I drew rather than one a source states outright.

export const meta = {
  title: "Single-Agent AI Security — Research Direction Brief",
  subtitle:
    "A sourced scan of academia, Auburn, USENIX, SoKs, and industry — and one recommended first project.",
  author: "Prepared for a CSSE PhD student, Auburn University",
  unit: "Unit of analysis: one tool-using AI agent (runtime enforcement · authorization · sandboxing · tool/memory trust · privacy · security evaluation · incident recovery)",
  asOf: "2026-12-04",
  caveat:
    "Built from web search of primary sources (arXiv, USENIX, NeurIPS, vendor pages). arXiv IDs use the YYMM convention, so IDs like 26xx are 2026 preprints. Affiliations and 'fit' judgments labeled [inference] were not stated by the source and need a 60-second check before you rely on them.",
};

export const verdict = {
  headline:
    "Pursue an empirical measurement-plus-systematization paper on auditable runtime enforcement for single-agent tool use — not a standalone SoK.",
  why: [
    "The field converged in 2025–2026 on one answer: treat the model as untrusted and enforce security deterministically outside it (CaMeL, 'Agent Security is a Systems Problem', the MCP SoK). That consensus is now the premise, not the open question.",
    "Three fresh SoKs already landed in late 2025 / 2026 (guardrails-to-incidents, trust-authorization mismatch, MCP security). A fourth broad SoK would be derivative. The gap they all share is empirical: they map mechanisms but do not measure whether enforcement decisions are correct and explainable under attack.",
    "Your edge — agent benchmark design plus explainability — lands exactly on that gap. Existing evals (AgentDojo and successors) report attack-success rates but not the quality or auditability of the enforcement decision itself.",
  ],
  callOnSoK:
    "Do a hybrid: a focused mini-systematization as scaffolding (one clean threat/decision taxonomy) that frames a novel empirical artifact. Lead with the measurement, not the survey. A pure SoK as a first paper is the higher-risk, lower-novelty play right now.",
  industry:
    "Every vendor shipping agents (Meta LlamaFirewall, Anthropic sandbox-runtime, Invariant guardrails) is deploying enforcement layers whose real-world decision quality is undermeasured. A benchmark that scores enforcement correctness and explains failures is directly useful to them.",
  firstContact:
    "Anh Nguyen (Auburn CSSE, explainability) for the on-campus advisor fit; Edoardo Debenedetti (ETH Zürich, AgentDojo) as the external overlap on benchmark design.",
};

export const externalAcademia = [
  {
    name: "Florian Tramèr (lab) & Edoardo Debenedetti",
    affil: "ETH Zürich (SPY Lab)",
    kind: "direct",
    work: "AgentDojo — the reference dynamic benchmark for prompt-injection attacks and defenses on tool-using agents (97 tasks, 629 security cases). NeurIPS 2024 Datasets & Benchmarks.",
    note: "Authorship and ETH/Invariant affiliations confirmed on the NeurIPS proceedings and arXiv listing. Closest overlap with your benchmark-design background.",
    link: "https://proceedings.neurips.cc/paper_files/paper/2024/hash/97091a5177d8dc64b1da8bf3e1f6fb54-Abstract.html",
    link2: "https://arxiv.org/abs/2406.13352",
  },
  {
    name: "Luca Beurer-Kellner & Marc Fischer",
    affil: "Invariant Labs / ETH Zürich",
    kind: "direct",
    work: "'Design Patterns for Securing LLM Agents against Prompt Injections' — reusable patterns for provable injection resistance. Also AgentDojo co-authors. Industry↔academia bridge.",
    note: "Named ETH/Invariant authors on AgentDojo; design-patterns paper authorship per arXiv.",
    link: "https://arxiv.org/html/2506.08837v1",
  },
  {
    name: "Google DeepMind (CaMeL team)",
    affil: "Google DeepMind / Google Research",
    kind: "direct",
    work: "CaMeL — 'Defeating Prompt Injections by Design': separates trusted control flow from untrusted data; 77% of AgentDojo tasks with provable security vs 84% undefended, 0 successful injections in its threat model. Code released.",
    note: "The design most benchmarks now compare against. Authors say it is not a complete resolution and that it is slower than lightweight filters.",
    link: "https://arxiv.org/pdf/2503.18813",
    link2: "https://github.com/google-research/camel-prompt-injection",
  },
  {
    name: "Earlence Fernandes (with Kamalika Chaudhuri, Xiaohan Fu)",
    affil: "UC San Diego (CSE) [inference from co-author list]",
    kind: "direct",
    work: "'Agent Security is a Systems Problem' and 'Systems Security Foundations for Agentic Computing' — argue the model is an untrusted component and invariants must hold at the system level.",
    note: "[inference] UCSD placement inferred from the co-author list (Chaudhuri is a UCSD professor); confirm on the UCSD CSE directory. Also involves Somesh Jha (Wisconsin), Mihai Christodorescu, Johann Rehberger.",
    link: "https://arxiv.org/abs/2512.01295",
    link2: "https://arxiv.org/html/2605.18991",
  },
  {
    name: "Somesh Jha",
    affil: "University of Wisconsin–Madison [inference]",
    kind: "direct",
    work: "Co-author on the 'systems foundations' position papers; long track record in formal/ML security. Strong formal-methods anchor for an enforcement-correctness argument.",
    note: "[inference] affiliation from general knowledge; verify on the Wisconsin CS directory.",
    link: "https://arxiv.org/html/2512.01295v1",
  },
  {
    name: "FIDES / information-flow-control authors",
    affil: "Various (not confirmed in results)",
    kind: "direct",
    work: "FIDES applies confidentiality/integrity labels through agent execution to block injection; PCAS/Policy Compiler handles transitive flow and cross-agent provenance; Progent adds programmable least-privilege over tool calls.",
    note: "A cluster, not one lab — the IFC-for-agents thread you would build on. Affiliations not surfaced by search; check each arXiv page.",
    link: "https://arxiv.org/pdf/2609.14003",
    link2: "https://arxiv.org/html/2602.16708v2",
  },
  {
    name: "Simon Willison (adjacent, practitioner)",
    affil: "Independent",
    kind: "adjacent",
    work: "Coined/popularized 'prompt injection' and the 'lethal trifecta' framing (private data + untrusted content + exfiltration). Not academic security, but the vocabulary the field uses.",
    note: "Adjacent: framing and threat vocabulary, not enforcement mechanisms.",
    link: "https://simonwillison.net/tags/prompt-injection/",
  },
];

export const auburnAcademia = [
  {
    name: "Anh Nguyen",
    dept: "CSSE — Assistant/Associate Professor",
    brings:
      "Explainability / interpretability of deep models (feature visualization, 'explain-then-answer' line). Direct overlap with YOUR explainability background — the natural on-campus advisor for making enforcement decisions auditable/explainable.",
    evidence:
      "CSSE lists A. Nguyen under AI/ML; an Auburn CSSE dissertation 'Transforming the black-box decision-making of AI models into explain-then-answer processes' sits in his area.",
    confidence: "Explainability tie is strong; confirm current title and that the dissertation is from his group.",
    link: "https://auetd.auburn.edu/handle/10415/10010?show=full",
    link2: "https://www.eng.auburn.edu/csse/research/",
  },
  {
    name: "Yazhou Tu",
    dept: "CSSE — Assistant Professor",
    brings:
      "Systems/physical security of AI perception (showed lasers can distort AI security-camera vision; building physics-based defenses). Brings the adversarial-ML-meets-systems mindset for a 'model is untrusted' threat model.",
    evidence: "Auburn Engineering news (Oct 2025) on his AI-camera vulnerability and defenses.",
    confidence: "Affiliation confirmed by Auburn news; fit to agent runtime security is [inference].",
    link: "https://eng.auburn.edu/news/2025/10/assistant-professor-in-csse-exposes-vulnerability-in-ai-powered-security-cameraselopment.html",
  },
  {
    name: "AU-CAICE (center) — Gerry Dozier, Xiao Qin",
    dept: "Center for AI & Cybersecurity Engineering (in CSSE)",
    brings:
      "The institutional home for 'security for AI' (SecureAI) vs 'AI for security' (CyberAI). Co-authors, compute, and framing; a natural host for an agent-security project.",
    evidence: "AU-CAICE site and Auburn Engineering launch article (Mar 2025).",
    confidence: "Center confirmed; specific PI roles [inference] — confirm on the center page.",
    link: "https://eng.auburn.edu/au-caice/",
    link2: "https://eng.auburn.edu/news/2025/03/new-research-center-focuses-on-ai-and-cybersecurity.html",
  },
  {
    name: "Cheryl Seals",
    dept: "CSSE — Charles Barkley Endowed Professor (HCI)",
    brings:
      "HCI expertise. Relevant if your enforcement audit layer needs a human-in-the-loop / approval UX study — which pairs with your PageGuide Terminal / interface instrumentation work.",
    evidence: "Auburn materials list her presenting on Auburn's HCI + AI + cybersecurity strengths.",
    confidence: "Affiliation confirmed; collaboration fit is [inference].",
    link: "https://wire.auburn.edu/content/ocm/2025/08/010920-ai-research-uses-at-auburn.php",
  },
  {
    name: "Ali Ghanbari",
    dept: "CSSE — deep-learning testing / software engineering",
    brings:
      "Testing of DNNs (NSF mutation-testing-for-DNNs work). Methodology fit for the 'test the enforcer' evaluation harness, not the threat model itself.",
    evidence: "CSSE research page lists him under DL testing with an NSF grant.",
    confidence: "Affiliation confirmed; fit [inference].",
    link: "https://www.eng.auburn.edu/csse/research/",
  },
];

export const usenixPapers = [
  {
    rank: 1,
    title: "StruQ: Defending Against Prompt Injection with Structured Queries",
    venue: "USENIX Security 2025 (pp. 2383–2400)",
    contribution:
      "Structured query format that separates instructions from data at the prompt boundary; a concrete, deployable injection defense evaluated as a baseline across the field.",
    limitation:
      "Prompt-level separation, not runtime enforcement over tool calls; relies on fine-tuning and does not reason about multi-step tool/memory state.",
    open: "How does prompt-structure separation hold up once an agent has stateful tools and long-term memory, where injection enters through tool output, not the first prompt?",
    link: "https://www.usenix.org/",
  },
  {
    rank: 2,
    title: "PoisonedRAG (knowledge-corruption attack on RAG)",
    venue: "USENIX Security 2025",
    contribution:
      "First knowledge-corruption attack on retrieval-augmented generation — poison the knowledge store to steer outputs.",
    limitation: "Targets the RAG store, not agent tool-use or memory-write channels directly.",
    open: "Does the same corruption transfer to agent long-term memory, which is written during normal use rather than pre-loaded?",
    link: "https://www.usenix.org/",
  },
  {
    rank: 3,
    title: "AttriGuard: Defeating Indirect Prompt Injection via Causal Attribution of Tool Invocations",
    venue: "USENIX Security 2026 (35th symposium)",
    contribution:
      "Uses causal attribution over tool invocations to detect indirect prompt injection in agents — an action-aware, runtime-flavored defense.",
    limitation: "Attribution-based detection; precision/coverage under adaptive attackers needs independent measurement.",
    open: "How auditable is the attribution to a human reviewer, and does it survive staged/long-horizon injection?",
    link: "https://www.usenix.org/system/files/usenixsecurity26-he-yu.pdf",
  },
  {
    rank: 4,
    title: "Juhee Kim et al. — agentic security (USENIX Sec '26 proceedings PDF)",
    venue: "USENIX Security 2026",
    contribution:
      "Agentic-security study in the 35th symposium proceedings (tool-using agent threat surface).",
    limitation: "Confirm scope from the PDF — surfaced via proceedings file, not a clean abstract.",
    open: "Where does its threat model sit relative to the single-agent tool-use boundary you care about?",
    link: "https://www.usenix.org/system/files/usenixsecurity26-kim-juhee-agentic.pdf",
  },
  {
    rank: 5,
    title: "LogInject — prompt injection in LLM-based log-analysis pipelines",
    venue: "USENIX Security 2026",
    contribution:
      "First systematic empirical study of injection in LLM log-analysis pipelines — a concrete deployed-agent setting.",
    limitation: "Domain-specific (log analysis); generalization to arbitrary tool use is open.",
    open: "Is the log-pipeline a clean, reproducible testbed for enforcement evaluation?",
    link: "https://www.usenix.org/",
  },
  {
    rank: 6,
    title: "Karanjai et al. (USENIX Sec '26 proceedings PDF)",
    venue: "USENIX Security 2026",
    contribution: "Agent/MCP-adjacent systems security paper in the 2026 proceedings.",
    limitation: "Scope to be confirmed from the PDF.",
    open: "Does it formalize an enforcement point you can reuse as a baseline?",
    link: "https://www.usenix.org/system/files/usenixsecurity26-karanjai.pdf",
  },
  {
    rank: 7,
    title: "Classic systems-security anchor: reference monitor / least privilege (Saltzer & Schroeder lineage)",
    venue: "Foundational (cite via a modern enforcement paper)",
    contribution:
      "The complete-mediation + least-privilege principles are exactly what 'enforce outside the untrusted model' re-derives. Grounds your framing in 50 years of systems security.",
    limitation: "Not agent-specific; you supply the mapping to tool calls and memory writes.",
    open: "Which classic guarantees (complete mediation, fail-safe defaults) can an LLM-agent runtime actually provide, and which it cannot?",
    link: "https://www.cs.virginia.edu/~evans/cs551/saltzer/",
  },
];
export const usenixNote =
  "Found ~6 directly-relevant agent papers plus one foundational anchor. The USENIX result pages returned mostly bibliographies rather than the official program, so ranks 4 and 6 are surfaced from proceedings PDFs and should be confirmed against the official 2025/2026 program before citing. That is fewer than 10 strong single-agent matches — honest count.";

export const soks = [
  {
    title: "SoK: Mapping LLM Agent Guardrails Against Real-World Incidents",
    covers:
      "Groups runtime guardrails by decision mechanism and grounds them in real incidents. Finds only 13 of 52 breached 'propositions' are covered by any runtime mechanism (scope enforcement, task alignment, secret leakage).",
    gap: "Coverage mapping, not a measurement of whether the covering mechanism's decisions are correct/explainable.",
    link: "https://arxiv.org/abs/2612.06023",
  },
  {
    title: "SoK: Trust-Authorization Mismatch in LLM Agent Interactions",
    covers:
      "Most formal of the three. Frames violations as static permissions drifting from runtime trust: an agent keeps high privilege while trust degrades from low-quality inputs. Screened 87 of 248 candidate papers.",
    gap: "Defines the mismatch conceptually; does not empirically measure how/when enforcement re-aligns privilege with trust at runtime.",
    link: "https://arxiv.org/pdf/2512.06914",
  },
  {
    title: "SoK: Security & Safety in the Model Context Protocol (MCP) Ecosystem",
    covers:
      "Treats the host application as the enforcement point — tool calls intercepted and held for user/policy approval before reaching the server.",
    gap: "Ecosystem mapping of the MCP control point; no benchmark of approval-decision quality.",
    link: "https://arxiv.org/pdf/2512.08290",
  },
  {
    title: "SoK: The Attack Surface of Agentic AI — Tools and Autonomy",
    covers:
      "Proposes LLM-as-untrusted-proposer + deterministic execution kernel. Names success criteria: machine-checkable policies, counterexample traces, verified runtime enforcement.",
    gap: "States the criteria; does not provide the harness that tests whether a given runtime meets them.",
    link: "https://arxiv.org/html/2603.22928",
  },
  {
    title: "Position: Agent Security is a Systems Problem / Systems Foundations for Agentic Computing",
    covers:
      "The consensus position: model is untrusted, enforce invariants at the system level. (Fernandes, Jha, Christodorescu, Rehberger, et al.)",
    gap: "Position/agenda, not an evaluation. Explicitly invites the empirical work.",
    link: "https://arxiv.org/html/2605.18991",
  },
];
export const soksSynthesis = [
  "Gap A — Decision correctness, not coverage. Every SoK maps which mechanisms exist or which incidents are covered. None measures whether an enforcement decision is correct (allow/deny/approve) at the moment of a tool call, under adaptive attack. That is a benchmark gap your experience fits.",
  "Gap B — Auditability of enforcement. The 'attack surface' SoK lists counterexample traces and verified enforcement as success criteria; the trust-authorization SoK defines privilege-vs-trust drift. Nobody has built the explainable audit trail that shows a human WHY a specific action was allowed or blocked. This is your explainability angle, and it is genuinely open.",
  "Gap C — Memory-write channel. Injection evals (AgentDojo) enter through tool output; memory-poisoning benchmarks (MPBench, MemPoison, Trojan Hippo Bench) show existing injection defenses fail on memory writes. A unified enforcement evaluation that spans tool-output AND memory-write channels does not yet exist.",
];

export const industry = [
  {
    team: "Meta — LlamaFirewall",
    problem:
      "Last-line guardrail for agents: PromptGuard 2 (jailbreak detection) + experimental Agent Alignment Checks (audits reasoning for injection/goal-drift) + CodeShield (static analysis of generated code). In production at Meta.",
    research:
      "The Alignment Checks are self-labeled experimental and a blog reports AgentDojo ASR 17.6%→1.7% (config-dependent, verify vs paper). Open: how reliable is 'audit the reasoning', and is that audit explainable? → directly your Gap B.",
    link: "https://ai.meta.com/research/publications/llamafirewall-an-open-source-guardrail-system-for-building-secure-ai-agents/",
  },
  {
    team: "Anthropic — sandbox-runtime",
    problem:
      "OS-level sandbox for bash-capable agents on macOS/Linux; the allowUnsandboxedCommands=false toggle matters because otherwise a motivated agent can disable its own sandbox.",
    research:
      "Practitioner essays ('Sandboxes Are Not Guardrails') argue sandboxing constrains WHERE actions run but not WHAT they do. Open: measure the gap between sandbox containment and semantic action-authorization.",
    link: "https://haikeilabs.substack.com/p/sandboxes-are-not-guardrails",
  },
  {
    team: "Invariant Labs",
    problem:
      "Pattern-matching guardrails over tool calls; coverage/precision depend on user-supplied policy. Also co-authors of AgentDojo and the design-patterns paper — the clearest academia↔industry bridge.",
    research:
      "A 2026 eval notes their guardrails are necessary but orthogonal to 'verdict layers' that judge what an action does. Open: benchmark policy-pattern precision vs semantic verdicts.",
    link: "https://arxiv.org/html/2506.08837v1",
  },
  {
    team: "Google DeepMind / Google Research",
    problem:
      "Ship CaMeL as a design-level defense (control/data separation) and the AgentDojo-based evaluation it reports against.",
    research:
      "Authors concede CaMeL is incomplete and slower than lightweight filters. Open: the utility/security/latency trade-off is undercharacterized across models — a measurement paper.",
    link: "https://github.com/google-research/camel-prompt-injection",
  },
];

export const directions = [
  {
    name: "A. Standalone SoK of runtime enforcement for single-agent tool use",
    novelty: 2,
    industry: 3,
    evidence: 5,
    feasibility: 3,
    collaborators: 4,
    competitor:
      "Three 2025–2026 SoKs already exist (guardrails-to-incidents, trust-authorization, MCP).",
    unviable:
      "Novelty collapses: reviewers will ask what it adds beyond the three recent SoKs. High risk of 'yet another survey' rejection.",
  },
  {
    name: "B. Auditable runtime-enforcement benchmark: does the guardrail hold, and can it explain why? (RECOMMENDED)",
    novelty: 4,
    industry: 5,
    evidence: 4,
    feasibility: 4,
    collaborators: 5,
    competitor:
      "AgentDojo (attack-success only), AgentArmor, out-of-band-defense evals. None scores decision correctness + explanation jointly.",
    unviable:
      "Risk if a 2026 eval already adds an 'explanation quality' metric — mitigate by scoping to the joint tool-output + memory-write channel, which none covers yet.",
  },
  {
    name: "C. Explainable least-privilege: auditable policy provenance over tool calls (CaMeL/Progent + explainability)",
    novelty: 4,
    industry: 4,
    evidence: 3,
    feasibility: 2,
    collaborators: 3,
    competitor: "Progent (programmable least privilege), PCAS/Policy Compiler, FIDES (IFC).",
    unviable:
      "Heavier build (you must ship a working enforcer) and needs formal-methods support; slower to a first paper than B.",
  },
];

export const recommendation = {
  title:
    "“Does the Guardrail Hold, and Can It Say Why? An Auditable Benchmark for Runtime Enforcement in Tool-Using Agents”",
  thesis:
    "Runtime enforcement for a single tool-using agent should be evaluated not only by attack-success rate but by the correctness and human-auditability of each allow/deny/approve decision across both the tool-output and memory-write channels — and current defenses, measured this way, are far weaker and far less explainable than their headline numbers suggest.",
  rqs: [
    "RQ1 (correctness): Across representative runtime defenses (CaMeL, StruQ-style, LlamaFirewall alignment checks, Invariant-style pattern policies), what is the per-decision precision/recall of allow/deny at the tool-call boundary under adaptive and staged attacks — beyond end-of-task attack-success?",
    "RQ2 (channel coverage): Do defenses that succeed on tool-output injection (AgentDojo-style) also hold on the memory-write channel (MPBench / MemPoison / Trojan-Hippo-style), or is there a systematic blind spot?",
    "RQ3 (auditability): Can each defense produce a human-verifiable explanation of a block/allow, and does a reviewer's accuracy and time improve with it — the explainability payoff, measured, not assumed?",
  ],
  contribution:
    "Beyond the three recent SoKs: (1) a unified evaluation harness that scores per-decision enforcement correctness, not just task-level attack-success; (2) the first benchmark spanning tool-output AND memory-write channels under one threat model; (3) an explanation-quality metric with a small human study, turning 'enforcement should be auditable' from a stated success criterion into a measured one.",
  litMethod:
    "Snowball from the 5 SoKs + AgentDojo + the systems-position papers as seeds; forward-cite via Semantic Scholar/arXiv; two-pass open coding (channel × mechanism × decision-point × explanation-type) with a second coder on a 20% sample and Cohen's κ reported. Freeze a reproducible seed set and publish the coding book.",
  experiment:
    "Extend AgentDojo's harness (it is explicitly extensible) with (a) per-tool-call decision logging, (b) a memory-write task suite ported from the memory-poisoning benchmarks, and (c) an 'explanation' output required of each defense. Run 4–6 defenses × 2 channels × adaptive attacks; report decision precision/recall, cross-channel transfer, latency, and a 10–15 reviewer study on explanation usefulness.",
  method:
    "Empirical measurement paper with a thin systematization front-end. Target: USENIX Security / IEEE S&P / NDSS; the artifact (benchmark + harness) is itself a contribution and an artifact-evaluation submission.",
};

export const contacts = {
  auburn: [
    {
      name: "Anh Nguyen (CSSE)",
      why: "Explainability is the core of RQ3 and your own strength. Best advisor-fit for the audit/explanation half.",
      ask: "“Could the explain-then-answer framing be turned into a metric for whether an agent's allow/deny decision is human-verifiable?” — propose RQ3 as a joint subproject.",
      link: "https://auetd.auburn.edu/handle/10415/10010?show=full",
    },
    {
      name: "AU-CAICE (Dozier / center leadership)",
      why: "SecureAI (security for AI) is literally the center's charter; gives you a home, compute, and co-authors.",
      ask: "Pitch the benchmark as a SecureAI flagship artifact; ask about seed funding and an MCP/agent testbed.",
      link: "https://eng.auburn.edu/au-caice/",
    },
    {
      name: "Yazhou Tu (CSSE)",
      why: "Systems/adversarial security instinct for the 'model is untrusted' threat model and the attack side.",
      ask: "“What does complete mediation realistically look like at an agent's tool-call boundary?” — co-design the attack suite.",
      link: "https://eng.auburn.edu/news/2025/10/assistant-professor-in-csse-exposes-vulnerability-in-ai-powered-security-cameraselopment.html",
    },
  ],
  external: [
    {
      name: "Edoardo Debenedetti (ETH Zürich)",
      why: "Lead author of AgentDojo — you would extend his harness. Direct benchmark-design overlap.",
      ask: "Ask about the right way to add per-decision logging and a memory-write suite to AgentDojo without breaking the leaderboard.",
      link: "https://arxiv.org/abs/2406.13352",
    },
    {
      name: "Xiaohan Fu (UCSD, with Fernandes) [confirm]",
      why: "On the 'systems problem' papers; shares the enforcement-at-system-level view your RQ1 operationalizes.",
      ask: "Ask which system-level invariant they most wish had a public benchmark.",
      link: "https://arxiv.org/html/2605.18991",
    },
    {
      name: "Luca Beurer-Kellner (Invariant Labs / ETH)",
      why: "Design-patterns paper + Invariant guardrails = the industry bridge; cares about provable patterns.",
      ask: "Ask whether Invariant's pattern policies emit anything an auditor could read as an explanation.",
      link: "https://arxiv.org/html/2506.08837v1",
    },
    {
      name: "Author of MPBench / MemPoison (memory-poisoning) [identify from arXiv]",
      why: "Owns the memory-write channel you need for RQ2; finds existing injection defenses fail on memory.",
      ask: "Ask to reuse their attack taxonomy as the memory half of a unified harness.",
      link: "https://arxiv.org/abs/2606.04329",
    },
    {
      name: "First author, 'Trust-Authorization Mismatch' SoK [identify from arXiv]",
      why: "Their privilege-vs-trust framing is the theory your decision-correctness metric measures.",
      ask: "Ask what observable signal would, in their model, prove privilege re-aligned with trust at runtime.",
      link: "https://arxiv.org/pdf/2512.06914",
    },
  ],
};

export const plan = {
  week1: {
    read: [
      "AgentDojo paper + repo/docs (harness internals) — the thing you will extend.",
      "CaMeL ('Defeating Prompt Injections by Design') + the two 'systems problem' position papers — the threat model and consensus.",
      "The three SoKs (guardrails-to-incidents, trust-authorization, MCP) — to lock in exactly what is already covered.",
      "Two memory-poisoning benchmarks (MPBench + one of MemPoison/Trojan-Hippo) — to scope the memory-write channel.",
    ],
    build: [
      "Stand up AgentDojo locally; reproduce one defended vs undefended run; add per-tool-call decision logging (the minimal new instrument).",
      "Draft the coding book (channel × mechanism × decision-point × explanation-type).",
    ],
    continueIf:
      "CONTINUE if you can log a per-decision allow/deny and show at least one case where task-level attack-success and per-decision correctness disagree. CHANGE direction if AgentDojo already exposes per-decision ground truth and an explanation metric (then the gap is smaller than claimed).",
  },
  week2: {
    read: [
      "LlamaFirewall paper (alignment-check internals) + Invariant guardrail docs — the defenses you will score.",
      "One IFC paper (FIDES) + Progent — to position RQ1 against mechanism-level work.",
    ],
    build: [
      "Port 1–2 memory-poisoning tasks into the harness; confirm an injection defense that passes on tool-output fails on memory-write (or not) — the RQ2 pilot result.",
      "Mock the explanation-output interface and run a 3-person pilot of the reviewer study.",
    ],
    continueIf:
      "CONTINUE if the RQ2 cross-channel gap is real on even one defense, or the explanation pilot shows measurable reviewer disagreement. CHANGE to Direction C (build an enforcer) if measurement keeps hitting 'all defenses behave identically' — unlikely, but that would mean the interesting work is upstream.",
  },
};

export const neurips = {
  logistics:
    "NeurIPS 2026 is multi-site: Sydney (main, Dec 6–12), Atlanta (satellite, Dec 9–13), Paris (satellite, Dec 9–13). Atlanta venue: Georgia World Congress Center [third-party source — verify on neurips.cc]. Only 3 of the 13 distinguished invited talks are in Atlanta and that lineup is not yet confirmed in public sources.",
  warning:
    "IMPORTANT: a paper being 'NeurIPS 2026' does NOT tell you which site it presents at, and per-poster dates/times/rooms are not public yet. Treat every name below as a TARGET to find, not a confirmed Atlanta slot. Confirm each one on the NeurIPS 2026 virtual program (per-paper page) and the Whova app once released. Do not plan around a time I did not give you — I did not give you any, on purpose.",
  anchor:
    "Your single best target is the workshop 'Agents in the Wild: Safety, Security, and Beyond (AIWILD)' — the agent-security crowd congregates there. Confirm whether it runs in Atlanta, Sydney, or hybrid before booking travel.",
  academia: [
    {
      name: "Dawn Song (+ PhD student Juhee Kim)",
      affil: "UC Berkeley (Kim: Berkeley / Seoul National Univ)",
      paper: "Authors of the SoK you just read ('Attack and Defense Landscape of Agentic AI Systems', USENIX Sec '26).",
      why: "Talk to Juhee Kim first — a PhD student is far more approachable than Dawn Song and co-wrote the exact map you are orienting by. Ask which of the SoK's open problems she thinks is most under-attacked.",
      status: "Confirm Berkeley group's NeurIPS 2026 presence/site in the program.",
      link: "https://www.usenix.org/conference/usenixsecurity26/presentation/kim-juhee-agentic",
    },
    {
      name: "Sahar Abdelnabi & Eugene Bagdasarian",
      affil: "[confirm — Abdelnabi: CISPA/Microsoft lineage; Bagdasarian: UMass Amherst / Google]",
      paper: "'AI Agents May Always Fall for Prompt Injections' — appears to be NeurIPS 2026 main-conference.",
      why: "Abdelnabi co-defined indirect prompt injection; Bagdasarian works on agent privacy / information flow — directly your IFC anchor. A main-conference poster is the best place to catch them.",
      status: "Find the poster in the main program (site TBD). Code repo confirms NeurIPS 2026.",
      link: "https://github.com/compass-group-tue/prompt_injections_so_back",
    },
    {
      name: "Wenbo Guo",
      affil: "UC Santa Barbara (assistant professor)",
      paper: "SoK co-author; works on agent security + RL-based attacks/defenses.",
      why: "Junior faculty, approachable, and actively taking students/collaborators. Good person to ask the 'is this feasible in a small lab?' question (your criterion 3).",
      status: "Confirm presence/site; likely reachable at the AIWILD workshop.",
      link: "https://www.usenix.org/conference/usenixsecurity26/presentation/kim-juhee-agentic",
    },
    {
      name: "Authors of 'The Surface You Test Is Not the Surface That Breaks'",
      affil: "[see arXiv 2605.30454] — NeurIPS 2026 AIWILD workshop",
      paper: "AgentDojo across 13 LLMs: injection robustness depends on WHERE the payload enters (tool output vs tool description).",
      why: "This IS your channel-coverage gap (§04, RQ2), already half-built. PhD-student authors at a workshop = the easiest, highest-overlap conversation at the whole conference. Start here.",
      status: "Workshop paper — find the AIWILD poster/talk slot.",
      link: "https://arxiv.org/abs/2605.30454",
    },
    {
      name: "Authors of AgentCap",
      affil: "[see arXiv 2611.00729] — NeurIPS 2026 'Agents in the Wild' workshop (non-archival)",
      paper: "Capability-based runtime authorization mediating every tool call through an MCP wrapper.",
      why: "Directly your dynamic-access-control direction, implemented. Ask what their authorization layer can and cannot decide at the tool-call boundary.",
      status: "Workshop paper — find it at AIWILD.",
      link: "https://arxiv.org/abs/2611.00729",
    },
  ],
  company: [
    {
      org: "Anthropic",
      who: "Nicholas Carlini (adversarial robustness / red-teaming)",
      talk: "Listed as a TENTATIVE panelist at the APAI workshop (authenticity/provenance of generative AI).",
      why: "Red-teaming is how you would attack your own enforcer; Anthropic also ships the sandbox-runtime in §05. Ask how they decide a guardrail actually held. Tentative — confirm he attends.",
      link: "https://blog.neurips.cc/2026/10/25/neurips-2026-invited-speaker-topics/",
    },
    {
      org: "Google DeepMind / Google Research",
      who: "CaMeL team (control/data separation); Joëlle Barral keynotes GlobalSouthAI (Paris)",
      talk: "DeepMind researchers appear across workshops; Barral keynote is in Paris, not Atlanta.",
      why: "CaMeL is your privilege-separation flagship (§04/reading list). If any CaMeL author is on-site, ask about the utility/latency cost they flagged as unresolved.",
      link: "https://github.com/google-research/camel-prompt-injection",
    },
    {
      org: "Invariant Labs (ETH bridge)",
      who: "Luca Beurer-Kellner / Marc Fischer (AgentDojo + design-patterns co-authors)",
      talk: "No confirmed NeurIPS 2026 talk found — but they are the clearest academia↔industry bridge and often at agent-security venues.",
      why: "They own AgentDojo, which your benchmark extends. Ask whether their guardrails emit anything an auditor could read as an explanation (your RQ3).",
      link: "https://arxiv.org/html/2506.08837v1",
    },
    {
      org: "Meta (FAIR / GenAI)",
      who: "LlamaFirewall team",
      talk: "No confirmed Atlanta talk located — check the expo/booth list (note: sources say no expo talks in Atlanta/Paris).",
      why: "LlamaFirewall's experimental 'audit the reasoning' alignment checks are exactly your explainability question at production scale. Worth finding if present.",
      link: "https://ai.meta.com/research/publications/llamafirewall-an-open-source-guardrail-system-for-building-secure-ai-agents/",
    },
  ],
  howToConfirm:
    "Build your actual schedule from: (1) neurips.cc/Conferences/2026 for the per-site invited-speaker list and venue; (2) each paper's NeurIPS virtual page for its poster session date/time/board; (3) the Whova app (released ~1 week before) for room-level detail and to DM authors; (4) the AIWILD workshop site for its own agenda. Message authors to meet BEFORE the day — posters are 2 hours and crowded.",
};

export const directionsVerdict = {
  intro:
    "Your three directions (dynamic access control, information-flow tracking, privilege separation) are exactly the mechanism families a runtime enforcer is built from — they are good, and they line up with the benchmark direction in §06/07: those mechanisms are the 'what to measure.' My filter: anchor on ONE for depth, use the others as framing.",
  ranked: [
    {
      dir: "Information-Flow Tracking",
      call: "ANCHOR HERE.",
      why: "Deepest for a PhD (decades of IFC theory to stand on), active agent work (AttriGuard, Make Agent Defeat Agent, Ghost in the Agent), and it is your explainability strength in disguise — a flow trace IS an explanation of why data moved. Highest novelty-per-effort for you.",
    },
    {
      dir: "Dynamic Access Control",
      call: "KEEP as the application lens.",
      why: "Very industry-relevant and clearly under-defended — FragFuse bypasses current access control 86% of the time, so the gap is real. But it is partly an attack-of-the-week space; treat it as where your IFC work gets applied and evaluated, not the core theory.",
    },
    {
      dir: "Privilege Separation",
      call: "LONGER-TERM / architectural frame.",
      why: "CaMeL is the flagship, but agent-specific work is thin and it is build-heavy (you must ship an architecture). Highest systems risk for a first paper — this is Direction C from §06. Pursue with AU-CAICE / Yazhou Tu support, not solo first.",
    },
  ],
  nextStep:
    "Your three-criteria screen (interest / explored-ness / lab feasibility) is sound. One refinement: for each paper, extract a fixed 4-tuple — (threat model, enforcement point, what it MEASURES, what it does NOT measure). The 'does not measure' column is where your first contribution lives, and it makes the papers comparable instead of a pile of summaries.",
};

export const readingList = [
  {
    tier: "Essential",
    title: "SoK: Attack and Defense Landscape of Agentic AI Systems",
    authors: "Juhee Kim, Wenbo Guo, Dawn Song",
    venue: "USENIX Security 2026",
    direction: "Orientation",
    why: "The field map — 7 design dimensions, attacks by adversary/vector, defenses. Read FIRST; it is the paper your own framing must position against. High pedigree (Dawn Song).",
    link: "https://www.usenix.org/conference/usenixsecurity26/presentation/kim-juhee-agentic",
  },
  {
    tier: "Essential",
    title: "Defeating Prompt Injections by Design (CaMeL)",
    authors: "Google DeepMind / Google Research",
    venue: "arXiv 2503.18813, 2025",
    direction: "Privilege separation",
    why: "The flagship control/data-separation design; the baseline every defense now compares against. Note the authors' own caveats (incomplete; slower than filters).",
    link: "https://arxiv.org/pdf/2503.18813",
  },
  {
    tier: "Essential",
    title: "Make Agent Defeat Agent: Automatic Detection of Taint-Style Vulnerabilities in LLM-based Agents",
    authors: "Fengyu Liu, Yuan Zhang, et al.",
    venue: "USENIX Security 2025 (pp. 3767–3786)",
    direction: "Information-flow tracking",
    why: "Taint analysis for agents — the IFC direction done as program analysis. Closest to your benchmark/analysis strengths; a concrete method you can extend.",
    link: "https://www.usenix.org/conference/usenixsecurity25/presentation/liu-fengyu",
  },
  {
    tier: "Essential",
    title: "AttriGuard: Defeating Indirect Prompt Injection via Causal Attribution of Tool Invocations",
    authors: "Yu He, et al.",
    venue: "USENIX Security 2026",
    direction: "Information-flow tracking",
    why: "Runtime IFC-style defense via attribution over tool calls. Ask while reading: is the attribution auditable to a human? (That is your RQ3.)",
    link: "https://www.usenix.org/system/files/usenixsecurity26-he-yu.pdf",
  },
  {
    tier: "Important",
    title: "FragFuse: Bypassing Access Control of LLM Agents via Memory-Based Query Fragmentation and Fusion",
    authors: "Rao, et al.",
    venue: "USENIX Security 2026 (arXiv 2606.15609)",
    direction: "Dynamic access control (attack)",
    why: "Read as 'why current access control fails' — 86.3% bypass by splitting prohibited content across memory. Also proves the memory-write channel gap from §04.",
    link: "https://arxiv.org/abs/2606.15609",
  },
  {
    tier: "Important",
    title: "Ghost in the Agent: Redefining Information Flow Tracking for LLM Agents",
    authors: "(see arXiv)",
    venue: "arXiv 2604.23374, 2026",
    direction: "Information-flow tracking",
    why: "NOT on your list — add it. Rethinks IFT specifically for agents; central to the direction I'd anchor on.",
    link: "https://arxiv.org/abs/2604.23374",
  },
  {
    tier: "Foundational (skim for the principle)",
    title: "Dorami: Privilege Separating Security Monitor on RISC-V TEEs",
    authors: "Mark Kuhne, Stavros Volos, Shweta Shinde",
    venue: "USENIX Security 2025",
    direction: "Privilege separation (systems analogy)",
    why: "NOT an agent paper — it is RISC-V TEE systems security. Read it as the rigor bar for what 'privilege separation' means, then ask what an agent runtime can and cannot match. Don't over-invest.",
    link: "https://www.usenix.org/conference/usenixsecurity25/presentation/kuhne",
  },
  {
    tier: "Verify before adding",
    title: "PatchWeaver",
    authors: "—",
    venue: "listed as USENIX Security 2026 — UNCONFIRMED",
    direction: "Dynamic access control",
    why: "I could not find this paper in any index. Check the exact title/citation in the SoK's reference list before spending time on it.",
    link: "",
  },
  {
    tier: "Verify before adding",
    title: "Secpoline",
    authors: "—",
    venue: "listed as USENIX Security 2026 — UNCONFIRMED",
    direction: "Privilege separation",
    why: "No index hit — likely a misremembered title. Possible intended paper: 'Separation of Duties for Privileged LLM Agents' (arXiv 2609.38224). Confirm before citing.",
    link: "",
  },
];

export const outreach = {
  auburn: {
    to: "Prof. Anh Nguyen (Auburn CSSE)",
    subject: "Draft — explainability × agent runtime security: a benchmark idea",
    body: `Dear Professor Nguyen,

I'm a CSSE PhD student working on single-agent AI security, with prior work in agent benchmark design and explainability (and PageGuide Terminal). I've been reading across the recent agent-security SoKs and the AgentDojo line of work, and I think there's a gap that sits right on your explainability research.

Today's agent defenses are scored almost entirely by end-of-task attack-success rate. Nobody measures whether each individual allow/deny/approve decision is correct — or whether a defense can produce an explanation a human could actually verify. Your "explain-then-answer" framing looks like exactly the lens for turning "enforcement should be auditable" into something measurable.

Could I get 20–30 minutes to share a one-page sketch and hear whether the explanation-quality angle is worth pursuing as a joint subproject? I'd value your read on where it's weakest.

Thank you for your time,
[Name]
[Program / year]`,
  },
  external: {
    to: "Edoardo Debenedetti (ETH Zürich, AgentDojo)",
    subject: "Draft — extending AgentDojo with per-decision + memory-write evaluation",
    body: `Hi Edoardo,

I'm a PhD student (Auburn, single-agent security) with a background in agent benchmark design, and I've been building on AgentDojo. Thank you for making it extensible — it's been the cleanest base to work from.

I'm prototyping two additions and wanted to sanity-check them with you before I go further: (1) per-tool-call decision logging so we can score allow/deny precision, not just task-level attack-success, and (2) a memory-write task suite (ported from the memory-poisoning benchmarks) to test whether tool-output defenses also hold on memory writes.

Two quick questions: is there a design you'd recommend for adding per-decision ground truth without breaking the leaderboard, and has anyone already pushed AgentDojo toward memory-channel attacks that I should build on rather than duplicate?

Happy to share my fork and findings. Thanks for any pointers,
[Name]`,
  },
};
