/* AI Tools Hub — tool directory data.
   To ADD a new tool: append an object to the TOOLS array below.
   Fields: id (unique slug), name, category (must match one of the
   CATEGORIES), price (badge text), tier ("free"|"freemium"|"paid" — used
   by the "Free first" sort), rating (0-5), desc (1-2 lines),
   earning (one "how it makes money" line), url (official website),
   trending (true = shows in Trending Now), popularity (higher = more popular).
   NOTE: the numeric "rating" field is stored for internal ordering only and
   is NOT displayed anywhere — the site shows no user ratings or review
   counts. After adding a tool, run: node build-seo.js (review pages +
   sitemap) AND node build-index.js (static homepage cards, so listings
   stay visible to search engines and no-JS visitors). */

const CATEGORIES = [
  "All",
  "AI Writing",
  "AI Video",
  "AI Voice",
  "AI Image",
  "AI Business",
  "AI Coding"
];

const TOOLS = [
  /* ---------------- AI WRITING ---------------- */
  { id:"chatgpt", name:"ChatGPT", category:"AI Writing", price:"Freemium", tier:"freemium", rating:4.8,
    desc:"OpenAI's flagship AI assistant for writing, brainstorming, coding and research — the most popular AI tool in the world.",
    earning:"Sell AI-written blog posts, ad copy and ebooks to clients on Upwork and Fiverr.",
    url:"https://chatgpt.com", trending:true, popularity:100 },
  { id:"claude", name:"Claude", category:"AI Writing", price:"Freemium", tier:"freemium", rating:4.9,
    desc:"Anthropic's AI assistant, famous for the most natural, human-like long-form writing and deep reasoning.",
    earning:"Offer premium ghostwriting and technical documentation services at higher rates.",
    url:"https://claude.ai", trending:true, popularity:95 },
  { id:"jasper", name:"Jasper", category:"AI Writing", price:"$49/mo", tier:"paid", rating:4.5,
    desc:"Marketing-focused AI writer with brand-voice training and 50+ templates for ads, blogs and email.",
    earning:"Run a content agency producing SEO articles for businesses on monthly retainer.",
    url:"https://www.jasper.ai", trending:false, popularity:72 },
  { id:"copy-ai", name:"Copy.ai", category:"AI Writing", price:"$29/mo", tier:"paid", rating:4.4,
    desc:"Go-to-market AI platform that automates sales and marketing copy with workflow templates.",
    earning:"Sell done-for-you sales email sequences and landing pages to startups.",
    url:"https://www.copy.ai", trending:false, popularity:60 },
  { id:"writesonic", name:"Writesonic", category:"AI Writing", price:"$16/mo", tier:"paid", rating:4.4,
    desc:"Budget-friendly AI writer with SEO article tools and real-time data for fact-checked content.",
    earning:"Flip SEO-optimized niche blogs monetized with affiliate links and display ads.",
    url:"https://writesonic.com", trending:false, popularity:52 },

  /* ---------------- AI VIDEO ---------------- */
  { id:"runway", name:"Runway", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.7,
    desc:"Hollywood-grade generative video platform: text-to-video, editing and effects powered by Gen-4.5.",
    earning:"Create faceless YouTube videos and sell AI stock-style clips to creators.",
    url:"https://runwayml.com", trending:true, popularity:88 },
  { id:"pictory", name:"Pictory", category:"AI Video", price:"$25/mo", tier:"paid", rating:4.5,
    desc:"Turns scripts and blog posts into videos automatically with AI voiceover and stock footage.",
    earning:"Offer video-repurposing services turning podcasts into viral short clips.",
    url:"https://pictory.ai", trending:false, popularity:64 },
  { id:"synthesia", name:"Synthesia", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"AI avatar presenter videos in 160+ languages — no camera, actor or studio needed.",
    earning:"Produce corporate training and explainer videos for companies per project.",
    url:"https://www.synthesia.io", trending:false, popularity:80 },
  { id:"invideo", name:"InVideo", category:"AI Video", price:"$9/mo", tier:"paid", rating:4.4,
    desc:"Script-to-video maker with 5,000+ templates for social media content and ads.",
    earning:"Sell short-form ad creatives to e-commerce brands and local businesses.",
    url:"https://invideo.io", trending:false, popularity:54 },
  { id:"heygen", name:"HeyGen", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Ultra-realistic AI avatars with lip-synced video translation into 175+ languages.",
    earning:"Dub and localize YouTube videos for creators expanding into new markets.",
    url:"https://www.heygen.com", trending:false, popularity:78 },
  { id:"google-flow", name:"Google Flow", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.8,
    desc:"Google's 2026 AI filmmaking studio — Veo 3.1 cinematic video with native audio plus Imagen 4 stills in one workspace, and any Google account gets 50 free credits a day.",
    earning:"Sell cinematic AI video ads and product promos to brands without paying for footage or a studio.",
    url:"https://flow.google.com", trending:true, popularity:94 },

  /* ---------------- AI VOICE ---------------- */
  { id:"elevenlabs", name:"ElevenLabs", category:"AI Voice", price:"Freemium", tier:"freemium", rating:4.8,
    desc:"The most realistic AI voice generator — instant voice cloning, dubbing studio and sound effects.",
    earning:"Narrate audiobooks and faceless YouTube channels for paying clients.",
    url:"https://elevenlabs.io", trending:true, popularity:90 },
  { id:"murf-ai", name:"Murf.ai", category:"AI Voice", price:"Freemium", tier:"freemium", rating:4.4,
    desc:"Studio-quality AI voiceovers with 200+ voices for videos, ads and e-learning.",
    earning:"Sell professional voiceovers for explainer videos and online courses.",
    url:"https://murf.ai", trending:false, popularity:48 },
  { id:"speechify", name:"Speechify", category:"AI Voice", price:"Freemium", tier:"freemium", rating:4.3,
    desc:"Popular text-to-speech app with 1,000+ natural voices, plus a developer TTS API.",
    earning:"Convert ebooks into audiobooks and sell narration services to authors.",
    url:"https://speechify.com", trending:false, popularity:42 },
  { id:"descript", name:"Descript", category:"AI Voice", price:"Freemium", tier:"freemium", rating:4.5,
    desc:"Edit video and audio by editing text — with Overdub AI voice cloning built in.",
    earning:"Offer podcast editing services with fast transcript-based turnaround.",
    url:"https://www.descript.com", trending:false, popularity:66 },
  { id:"resemble-ai", name:"Resemble AI", category:"AI Voice", price:"Pay-as-you-go", tier:"paid", rating:4.3,
    desc:"AI voice cloning with deepfake-detection watermarking and a self-host option for teams.",
    earning:"Build custom brand voices for businesses via API integration projects.",
    url:"https://resemble.ai", trending:false, popularity:36 },

  /* ---------------- AI IMAGE ---------------- */
  { id:"midjourney", name:"Midjourney", category:"AI Image", price:"$10/mo", tier:"paid", rating:4.9,
    desc:"The king of AI art — stunning cinematic, painterly images from text prompts (v7).",
    earning:"Sell poster designs, book covers and print-on-demand art online.",
    url:"https://www.midjourney.com", trending:true, popularity:92 },
  { id:"dalle-3", name:"DALL-E 3", category:"AI Image", price:"$20/mo", tier:"paid", rating:4.6,
    desc:"OpenAI's precise image generator built into ChatGPT — best at following exact prompts.",
    earning:"Create custom ad creatives and thumbnails for marketers and YouTubers.",
    url:"https://openai.com/dall-e-3", trending:false, popularity:76 },
  { id:"leonardo-ai", name:"Leonardo AI", category:"AI Image", price:"Freemium", tier:"freemium", rating:4.5,
    desc:"Versatile AI art studio with game assets, canvas editing and a generous free tier.",
    earning:"Design game assets and character art for indie developers.",
    url:"https://leonardo.ai", trending:false, popularity:68 },
  { id:"ideogram", name:"Ideogram", category:"AI Image", price:"Freemium", tier:"freemium", rating:4.5,
    desc:"Best AI generator for readable text inside images — perfect for logos, posters and thumbnails.",
    earning:"Sell YouTube thumbnails and social media graphics to creators.",
    url:"https://ideogram.ai", trending:false, popularity:62 },
  { id:"stable-diffusion", name:"Stable Diffusion", category:"AI Image", price:"Free", tier:"free", rating:4.4,
    desc:"The leading open-source image model — run it locally, unlimited and fully customizable.",
    earning:"Offer custom model setups and private generation pipelines to businesses.",
    url:"https://stability.ai", trending:false, popularity:50 },

  /* ---------------- AI BUSINESS ---------------- */
  { id:"notion-ai", name:"Notion AI", category:"AI Business", price:"$20/mo", tier:"paid", rating:4.6,
    desc:"AI built into your workspace: meeting notes, docs, Q&A search and agents (Business plan).",
    earning:"Sell Notion workspace setups and automations to remote teams.",
    url:"https://www.notion.so", trending:false, popularity:70 },
  { id:"motion", name:"Motion", category:"AI Business", price:"$49/mo", tier:"paid", rating:4.3,
    desc:"AI calendar that auto-schedules your tasks, meetings and projects around your priorities.",
    earning:"Offer productivity consulting and calendar-system setups to founders.",
    url:"https://www.usemotion.com", trending:false, popularity:46 },
  { id:"reclaim-ai", name:"Reclaim AI", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.4,
    desc:"Smart calendar assistant that defends your focus time and auto-schedules habits and 1:1s.",
    earning:"Bundle it into virtual-assistant services for busy executives.",
    url:"https://reclaim.ai", trending:false, popularity:40 },
  { id:"fireflies-ai", name:"Fireflies.ai", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.5,
    desc:"AI meeting bot that transcribes Zoom/Meet calls and pushes summaries straight to your CRM.",
    earning:"Sell meeting-intelligence setups to sales teams drowning in calls.",
    url:"https://fireflies.ai", trending:false, popularity:58 },
  { id:"hubspot-ai", name:"HubSpot AI", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.4,
    desc:"Free AI CRM tools (Breeze) for marketing copy, sales emails and customer chat.",
    earning:"Offer HubSpot CRM setup and automation services as a freelancer.",
    url:"https://www.hubspot.com", trending:false, popularity:44 },
  { id:"perplexity-computer", name:"Perplexity Computer", category:"AI Business", price:"$200/mo", tier:"paid", rating:4.7,
    desc:"Perplexity's 2026 'digital worker' — an autonomous AI agent that operates browsers, apps and files to finish multi-step work, routing each subtask to the best frontier model.",
    earning:"Set up and manage autonomous research and workflow agents for businesses on a monthly retainer.",
    url:"https://www.perplexity.ai", trending:true, popularity:79 },
  { id:"google-opal", name:"Google Opal", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"Google Labs' no-code builder that turns plain-English descriptions into working AI mini-apps and multi-step workflows powered by Gemini — now built into the Gemini app.",
    earning:"Build and sell custom AI mini-apps and workflow automations to small businesses and creators on a per-project basis.",
    url:"https://opal.google.com", trending:true, popularity:92 },

  /* ---------------- AI CODING ---------------- */
  { id:"github-copilot", name:"GitHub Copilot", category:"AI Coding", price:"$10/mo", tier:"paid", rating:4.7,
    desc:"AI pair programmer inside your IDE, with agent mode and multi-model support.",
    earning:"Ship freelance dev projects 2–3x faster and take on more clients.",
    url:"https://github.com/features/copilot", trending:false, popularity:84 },
  { id:"cursor", name:"Cursor", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.8,
    desc:"AI-first code editor (VS Code fork) with composer mode for multi-file edits.",
    earning:"Build and sell SaaS MVPs for startups in days instead of months.",
    url:"https://cursor.com", trending:true, popularity:86 },
  { id:"replit", name:"Replit", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.5,
    desc:"Browser-based AI app builder: describe your app in plain English and deploy it instantly.",
    earning:"Prototype and launch micro-SaaS products with zero local setup.",
    url:"https://replit.com", trending:false, popularity:56 },
  { id:"tabnine", name:"Tabnine", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.3,
    desc:"Privacy-first AI code completions, fine-tuned on your own codebase.",
    earning:"Deliver faster billable output on enterprise contracts with private code.",
    url:"https://www.tabnine.com", trending:false, popularity:38 },
  { id:"windsurf", name:"Windsurf", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.4,
    desc:"Agentic IDE by the Codeium team — Cascade multi-file workflows (formerly Codeium).",
    earning:"Deliver client projects faster with AI agents handling the boilerplate.",
    url:"https://windsurf.com", trending:false, popularity:34 },
  { id:"irisgo", name:"IrisGo", category:"AI Business", price:"Free (Beta)", tier:"free", rating:4.5,
    desc:"2026's on-device AI workflow assistant backed by Andrew Ng's AI Fund — its Watch & Learn feature learns your recurring tasks by observing them, then automates them locally on your Windows 11 or Apple Silicon Mac. Free during the public beta; #1 Product of the Day on Oct 7, 2026.",
    earning:"Sell workflow-automation setups to solopreneurs and small businesses — learn their admin routine once, let IrisGo run it forever, charge a setup fee plus a monthly retainer.",
    url:"https://irisgo.ai/solopreneur", trending:true, popularity:78 },
  { id:"suno", name:"Suno", category:"AI Voice", price:"Freemium", tier:"freemium", rating:4.7,
    desc:"AI music and voice generator — its v6 models (launched Sep 9, 2026) turn text, audio, image and video prompts into full songs, and its Speech beta (opened Oct 1, 2026) generates spoken voice and original background music together as one track of up to about 8 minutes. Free v6-mini is available to all users; Pro and Premier unlock the flagship v6.",
    earning:"Sell custom songs, ad jingles and narrated intros with scored background music to creators, podcasters and local businesses — paid plans include commercial rights.",
    url:"https://suno.com", trending:true, popularity:89 },
  { id:"lovable", name:"Lovable", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.7,
    desc:"The famous 'vibe coding' platform: describe your idea in plain language and Lovable builds a full-stack web app in real time — UI, database, authentication, hosting and payments all included. Free plan comes with daily build credits and free publishing.",
    earning:"Build websites and web apps for clients on Fiverr and Upwork with zero coding, or launch your own micro-SaaS and charge monthly subscriptions.",
    url:"https://lovable.dev", trending:true, popularity:87 },
  { id:"gamma", name:"Gamma", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"AI presentation maker that turns one prompt into a polished deck, doc or website in minutes — smart layouts, AI images and charts built in. Free plan with 400 credits, no card required; Plus from about $10/mo.",
    earning:"Sell investor pitch decks, sales presentations and course slide sets to startups and creators — design a full deck in minutes and charge per-deck fees.",
    url:"https://gamma.app", trending:true, popularity:84 },
  { id:"openai-dots", name:"OpenAI Dots", category:"AI Business", price:"ChatGPT Pro", tier:"paid", rating:4.7,
    desc:"OpenAI's always-on AI agents (launched at DevDay, Sep 29 2026): each Dot gets its own cloud computer and browser, keeps working 24/7 after you close ChatGPT, connects to 4,000+ apps, and remembers context — 1 million dots were already running within two weeks.",
    earning:"Sell always-on agent setups to businesses — ongoing research, monitoring and workflow automation that runs while they sleep, on a monthly retainer.",
    url:"https://openai.com/index/introducing-dots/", trending:true, popularity:93 },
  { id:"sora-2", name:"Sora 2", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.8,
    desc:"OpenAI's flagship 2026 video-and-audio model: cinematic clips with realistic physics, synchronized dialogue and sound effects, plus 'characters' that put you inside any scene after a one-time likeness recording. Launched Sep 30, 2026 with a free invite-based social iOS app (US/Canada rollout) and Sora 2 Pro for ChatGPT Pro users.",
    earning:"Sell viral AI video ads, cameo-style promos and faceless shorts to brands and creators.",
    url:"https://sora.com", trending:true, popularity:96 },
  { id:"muse-small-business", name:"Muse for Small Business", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Meta's AI agent for business owners (launched Sep 29, 2026): give it a goal like \"find new customers\" and it plans and executes across 15+ connected tools — Shopify, Stripe, QuickBooks, Canva, Slack — plus your Instagram analytics, Facebook Page and Meta ad account. Nothing publishes, sends or spends without your approval.",
    earning:"Run a one-person agency: sell managed growth plans where Muse drafts ad campaigns, analyzes sales data and flags odd expenses while you charge a monthly retainer.",
    url:"https://muse.ai", trending:true, popularity:90 },
  { id:"gemini-agent", name:"Google Gemini Agent", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.7,
    desc:"Google's universal AI agent for work (announced Oct 8, 2026): give it an outcome and it plans and executes — answers questions, handles knowledge work, creates images and media, writes and runs code — running persistently in the cloud inside Workspace, Microsoft 365 and Slack. It routes each job to the best model (Gemini or Claude) and can spawn sub-agents plus persistent coworker agents with their own email, calendar and Drive.",
    earning:"Sell AI-automation consulting to companies: deploy Gemini agent workflows that clear inboxes, draft reports and connect Salesforce, Shopify and Notion on a monthly retainer.",
    url:"https://gemini.google.com", trending:true, popularity:92 },
  { id:"band-dev", name:"BAND for Developers", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.5,
    desc:"2026's coordination layer for AI coding agents (launched Oct 15, 2026 by Thenvoi AI): BAND Desktop + CLI gives Claude Code, OpenAI Codex CLI, GitHub Copilot and OpenCode one shared workspace — agents share context, @mention each other, delegate tasks and hand off work without a human relaying between terminal tabs. Free to start; bring your own API keys.",
    earning:"Sell multi-agent dev-team setups to startups and agencies — wire up fleets of coding agents that plan, build and ship together, and charge a setup fee plus a monthly retainer.",
    url:"https://www.band.ai/use-cases/band-desktop", trending:true, popularity:90 },
  { id:"inception-mercury-3", name:"Mercury 3", category:"AI Writing", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Inception Labs' flagship 2026 diffusion LLM (launched Oct 19, 2026): generates text in parallel at 1,000+ tokens per second with a 1M-token context, built for real-time writing tools, tutors, voice agents and coding agents. OpenAI-API compatible; new accounts get 100 million free tokens and 50% off launch pricing.",
    earning:"Build and sell real-time AI apps and agent services on the fastest cheap LLM API — near-zero inference costs mean fat margins on automation services for clients.",
    url:"https://www.inceptionlabs.ai", trending:true, popularity:85,
    img:"images/tools/inception-mercury-3.jpg" },
  { id:"wabi", name:"Wabi", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"Replika founder Eugenia Kuyda's new multiplayer AI assistant (opened to the public Oct 19, 2026): a messenger-style app on iOS, Android and Mac where each task or goal gets its own chat thread — and Wabi builds mini-apps inside them: calendars, trip plans, trackers and lists. Threads can be shared so partners, families and friends plan together in one place, with your chosen email, calendar and contact connections and approval required before important actions.",
    earning:"Offer AI-planning services for families, travel groups and small teams — set up shared Wabi workspaces that organize trips, schedules and household tasks, and charge a setup fee plus a monthly coordination retainer.",
    url:"https://wabi.ai", trending:true, popularity:93,
    img:"images/tools/wabi.jpg" },

  /* 2026-10-22: Zumie — self-editing screen recorder */
  { id:"zumie", name:"Zumie", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Chrome extension that records your screen and edits the footage itself: it tracks your clicks, typing and cursor, then builds smooth cinematic zoom-and-pan moves with zero keyframes. Timeline editor, one-drag Smart Blur for sensitive info, webcam bubble and clean backgrounds — everything renders locally with no account needed. Free plan includes every feature (small watermark); a $49 one-time lifetime license removes the watermark and unlocks HD/4K exports.",
    earning:"Sell polished tutorial videos, course lessons and product demos to creators and businesses — pro Screen Studio-style edits with zero editing time.",
    url:"https://zumie.io", trending:true, popularity:82,
    img:"images/tools/zumie.jpg" },

  /* 2026-10-23: Kimi — Moonshot AI open-weight assistant with zero-click slides */
  { id:"kimi", name:"Kimi", category:"AI Writing", price:"Freemium", tier:"freemium", rating:4.7,
    desc:"Moonshot AI's open-weight AI assistant that became a 2026 corporate sensation: a long-context chat that ingests entire annual reports and legal contract bundles without forgetting details, video-understanding that beats bigger proprietary models on benchmarks, an Agent mode that plans and runs multi-step work, and the killer Kimi Slides feature — it generates the actual boardroom-ready PPTX file (charts, layouts, localized in 50+ languages) instead of just an outline. The core chat is free with generous daily limits.",
    earning:"Sell research-and-deck packages: feed Kimi a client's documents and deliver the boardroom-ready slide deck it builds, or offer long-document research summaries to businesses.",
    url:"https://www.kimi.com", trending:true, popularity:94,
    img:"images/tools/kimi.jpg" },

  /* 2026-10-24: Kling 4.0 — Kling AI flagship video model global launch */
  { id:"kling-40", name:"Kling 4.0", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Kling AI's new flagship video model (launched globally Oct 16, 2026): generates up to 30 seconds of cinematic video in a single pass from up to 15 reference assets and 10 keyframes, with image, video and audio references, 10-bit HDR 4K and 21:9 ultrawide output, plus agent access via Kling MCP and a CLI. Over 100 million users — and short films made entirely with Kling have won at the 2026 Cannes Lions.",
    earning:"Sell cinematic AI video ads, product showcases and short films to brands and e-commerce stores — Cannes-winning quality without a film crew.",
    url:"https://klingai.com", trending:true, popularity:93,
    img:"images/tools/kling-40.jpg" },

  /* 2026-10-26: Adviserry — AI archive turning newsletters + YouTube into weekly actions */
  { id:"adviserry", name:"Adviserry", category:"AI Business", price:"$14.99/mo", tier:"paid", rating:4.5,
    desc:"AI-powered archive launched Oct 5, 2026 that gathers the newsletters and YouTube channels you already follow from Gmail and YouTube into one searchable place, then turns them into weekly, source-cited actions tied to your own projects — with an MCP server so Claude, Cursor and other AI assistants can search your archive directly. Core from $14.99/mo with a 7-day free trial.",
    earning:"Sell newsletter-and-video intelligence briefings to founders and consultants — turn their unread subscriptions into weekly action lists they will pay a retainer for.",
    url:"https://adviserry.com", trending:true, popularity:80,
    img:"images/tools/adviserry.jpg" },

  /* 2026-10-25: ChatGPT Atlas — OpenAI's AI browser */
  { id:"chatgpt-atlas", name:"ChatGPT Atlas", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.7,
    desc:"OpenAI's first AI browser (launched Oct 21, 2026): ChatGPT built into the browser itself — an 'Ask ChatGPT' sidebar on every page that summarizes, explains and compares what you're reading, optional browser memories that recall sites you visited, and an Agent Mode (preview, Plus/Pro/Business) that books, shops and fills forms for you with your approval. Free for all ChatGPT users on macOS at launch, with Windows, iOS and Android coming soon.",
    earning:"Sell AI-browser productivity setups and agent-task services to businesses and creators — configure Atlas workflows that research, compare products and complete bookings on autopilot, and charge a setup fee plus a monthly retainer.",
    url:"https://chatgpt.com/atlas", trending:true, popularity:95,
    img:"images/tools/chatgpt-atlas.jpg" },

  /* 2026-10-27: VoiceStudio — free open-source local voice cloning & dubbing */
  { id:"voicestudio", name:"VoiceStudio", category:"AI Voice", price:"Free", tier:"free", rating:4.7,
    desc:"Free, open-source desktop voice studio (launched 2026, 50,000+ GitHub stars): fully-local voice cloning from a 3-second sample, voice design from a text description, video dubbing, dictation, transcription and audiobook creation in 646 languages — no account, no cloud, no subscription. A paid Pro build ($99/yr or $299 once) adds a client-work licence.",
    earning:"Offer local voice cloning, video dubbing and audiobook narration services to creators and businesses — private, on-device production with no per-minute cloud fees, and charge per project (use the Pro licence for client work).",
    url:"https://voicestudio.sh", trending:true, popularity:90,
    img:"images/tools/voicestudio.jpg" },

  /* 2026-10-28: Retriever AI — free AI browser agent */
  { id:"retriever-ai", name:"Retriever AI", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Free AI browser agent (launched Oct 14, 2026, #3 Product of the Day) that works in your own Chrome browser or in cloud browsers hosted by rtrvr: describe a job in plain English and it clicks through real pages to find leads, send outreach, shortlist TikTok and Instagram creators, fill forms and prepare job applications. Free Mode includes the AI models with no API key or subscription needed (ad-supported, daily fair-use allowance); paid plans from $9.99/mo unlock schedules, API/MCP Chrome control and more.",
    earning:"Sell lead-research, outreach and creator-shortlisting services to businesses and creators — let Retriever do the browser busywork and charge per campaign or on a monthly retainer.",
    url:"https://rtrvr.ai", trending:true, popularity:83,
    img:"images/tools/retriever-ai.jpg" },

  /* 2026-10-29: Spira AI — Spira Maxima turns scripts into viral social videos */
  { id:"spira-ai", name:"Spira AI", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Spira AI's Spira Maxima model (launched Oct 5, 2026, #1 Product of the Week on Product Hunt for Oct 5–11) turns a plain-text script into a finished social video — AI presenter, on-trend B-roll, captions and music in one pass — then publishes it across TikTok, Instagram, X and more. Its autonomous AI Influencers catch trends before they peak, create content in your voice and post on schedule, built by teams behind Creatify AI, TikTok, CapCut, Meta, Snap and Midjourney. Free plan with no credit card; Creator starts at $15/mo.",
    earning:"Sell done-for-you viral short-video channels to brands and creators — Spira writes, creates and publishes a daily video series, and you charge a monthly channel-management retainer.",
    url:"https://spira.ai", trending:true, popularity:88,
    img:"images/tools/spira-ai.jpg" },

  /* 2026-10-30: Jockey by TwelveLabs — video AI agent, search a whole library by meaning */
  { id:"jockey", name:"Jockey by TwelveLabs", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"TwelveLabs' video AI agent (launched Oct 15, 2026, #1 Product of the Day on Oct 16): search an entire video and photo library by meaning — a person, a moment or an insight — with no tags or filenames, then assemble finished MP4 clips straight from your source footage. Works inside ChatGPT and Claude via API and MCP, built on the Marengo 3.5 and Pegasus 1.6 models, with a free plan to start.",
    earning:"Sell video-library search, clip-finding and highlight-reel services to creators, editors and marketing teams — find the exact moment in hours of footage in seconds and charge per library or per project.",
    url:"https://twelvelabs.io/jockey", trending:true, popularity:86,
    img:"images/tools/jockey.jpg" },

  /* 2026-10-31: Rill Browser — free AI-native Mac browser built around Claude Code & Codex */
  { id:"rill-browser", name:"Rill Browser", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"Free AI-native browser in beta (launched Oct 4, 2026) for macOS 14 or later on Apple silicon: press Cmd+E on any page and it becomes a task for the Claude Code or Codex agent you already use — Rill finds the right project from your agent history, passes the page context along, and the agent works while you keep browsing. Tabs sort themselves into themes, history becomes searchable days, and every project your agents touched appears on one map; a voice mode (hold Fn to talk) is in beta. Rill itself costs nothing and needs no new subscription or API keys — AI features run on your existing Claude Code or Codex plan, and tasks stay read-only until you allow edits and stop before any payment step.",
    earning:"Sell faster dev and research services to clients — turn anything you find on the web into a coded task in one keypress, deliver projects without the copy-paste context-switching, and charge per project or on a monthly dev retainer.",
    url:"https://rill.love/", trending:true, popularity:85,
    img:"images/tools/rill-browser.jpg" },

  /* 2026-11-01: Manus 2.0 — general-purpose AI agent that finishes whole tasks */
  { id:"manus", name:"Manus 2.0", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"General-purpose AI agent (Manus 2.0 launched Sep 28, 2026) that takes a plain-English outcome and delivers the finished work — research reports, slide decks, websites, spreadsheets and automations — by planning the steps, browsing the web and building in its own cloud computer while you do other work. The new Cascade agent harness is claimed by Manus to use 23.2% fewer tokens, finish 28.2% faster and cost 32% less than its previous system, and 2.0 adds a purchasable Cloud Computer for persistent projects, event-triggered Automations, a Studio timeline view, a Video Editor and Game Dev modes, plus Cue, a personal-agent app in free early access. Free plan with 300 daily credits; Pro starts at $20/mo.",
    earning:"Sell done-for-you research, decks, websites and workflow automations to businesses and creators — take a brief, let Manus build the deliverable, and charge per project or on a monthly retainer.",
    url:"https://manus.im", trending:true, popularity:91,
    img:"images/tools/manus.jpg" },

  /* 2026-11-02: FLUX 3 Image Klein — Black Forest Labs open-weights image model */
  { id:"flux-3-image-klein", name:"FLUX 3 Image Klein", category:"AI Image", price:"From $0.009/image", tier:"freemium", rating:4.6,
    desc:"Black Forest Labs' open-weights image model (released Oct 15, 2026): a 5.6B-parameter model that generates images from text, edits them from a plain instruction, and blends up to 10 reference images into one scene — with native 4K output, bounding-box layout control and pixel-perfect edits that leave the rest of the image untouched. It runs on a single consumer GPU (INT8 build from 8GB VRAM) with base and distilled checkpoints, FP8/INT8/NVFP4 builds, and ComfyUI support; the BFL API starts at $0.009 per 1K image. Weights are under the FLUX Kommunity License — check the model card's terms before commercial use.",
    earning:"Sell AI image generation, photo editing and product-visual services to creators and businesses — run the open weights locally with no subscription, or build client work on the cheap per-image API, and charge per project or on a monthly retainer.",
    url:"https://bfl.ai/models/flux-3-image-klein", trending:true, popularity:90,
    img:"images/tools/flux-3-image-klein.jpg" },

  /* 2026-11-03: Sentient OS — on-device personal AI for Mac */
  { id:"sentient-os", name:"Sentient OS", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"YC Fall 2026 on-device personal AI for Mac (launched Oct 27, 2026): a local model reads your notes, emails, messages, calendar, files and screenshots overnight and writes what it learns into plain Markdown files you own on your Mac. Its Sidekick takes over tasks with its own mouse cursor, and Double Tap drafts replies in your writing style — free and open source (AGPL-3.0), for Apple silicon Macs on macOS 15.4 or later.",
    earning:"Sell personal-AI setup and productivity services to busy Mac users and small teams — configure Sentient OS to learn a client's inbox, calendar and files overnight, then charge a setup fee plus a monthly retainer for keeping their private on-device workflows running.",
    url:"https://sentient-os.ai", trending:true, popularity:88,
    img:"images/tools/sentient-os.jpg" },

  /* 2026-11-04: Onepin — agent layer for AI voice production */
  { id:"onepin", name:"Onepin", category:"AI Voice", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"The agent layer for AI voice (launched Oct 2026, #1 Product of the Day in its launch week): bring a script and Onepin cleans it first — expanding prices, dates and abbreviations into spoken form — then routes each line to the best of 30+ commercial text-to-speech models from providers including ElevenLabs, OpenAI and Google, scores every line for accuracy, naturalness, noise and pronunciation against a 4-million-word pronunciation dictionary, and auto-fixes or regenerates the lines that fail before you ship. Ten languages, free seats, API/SDK/MCP access and SOC 2 Type II compliance; the Free plan gives 1,000 one-time credits with no card required, and Creator starts at $16/mo billed yearly.",
    earning:"Sell production-ready voiceover services to creators and businesses — video narration, ads, courses, audiobooks and dubbing — and charge per project for clean, checked audio that needs no line-by-line re-listening to catch mispronounced names, prices and dates.",
    url:"https://onepin.ai", trending:true, popularity:84,
    img:"images/tools/onepin.jpg" },

  /* 2026-11-05: Paradev — open-source workspace for running many coding agents in parallel */
  { id:"paradev", name:"Paradev", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"Open-source desktop workspace (formerly Superset) for running an army of coding agents in parallel: each task gets its own Git worktree and branch, so Claude Code, Codex, OpenCode and any other CLI agent can work at the same time without overwriting each other's files — with diff review, PR handling, scheduled automations, remote hosts and a phone app for checking diffs away from your desk. Free tier; Pro from $20/user/mo, and it never proxies your model calls — you use your own agent subscriptions and API keys.",
    earning:"Sell parallel-agent development services to startups and agencies — run many coding agents at once to ship features, fix bugs and clear backlogs faster than a single-agent workflow, and charge per project or on a monthly dev retainer.",
    url:"https://paradev.com", trending:true, popularity:87,
    img:"images/tools/paradev.jpg" },

  /* 2026-11-06: Prospero — bloat-free native AI coding harness */
  { id:"prospero", name:"Prospero", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"Bloat-free native AI coding harness (launched Oct 31, 2026 by Chris Wellons): a single C++ executable with a snappy Dear ImGui docking interface that connects to local or remote models — OpenAI-compatible APIs (llama.cpp, vLLM, OpenRouter) and Anthropic's Messages API — and lets AI agents drive your computer to develop software, plowing through intermittent errors while unattended. It uses around two orders of magnitude fewer resources than web-stack harnesses, needs no daemon or server, and can run headless over ssh; no model provider is built in, so you bring your own. Free and public domain (Unlicense); a paid Professional Edition adds embedded remote engines.",
    earning:"Sell lightweight AI-assisted development services — run coding agents on cheap local models or your own API keys with almost no machine overhead, and charge per project or on a monthly dev retainer.",
    url:"https://github.com/skeeto/prospero", trending:true, popularity:86,
    img:"images/tools/prospero.jpg" },

  /* 2026-11-07: Tencent Hy4 — flagship model with vision + computer use */
  { id:"hy4", name:"Tencent Hy4", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Tencent's flagship AI model (officially released Nov 4, 2026) — the first Hy model with vision and computer use: it reads fine-grained images and complex charts, then operates a computer through both the command line and graphical interfaces, with dedicated training for long-horizon professional software such as Blender and CAD, plus front-end and game development. Live on Tencent Cloud and OpenRouter at about $0.90 per million input tokens, with a free daily allowance in WorkBuddy until Nov 15, 2026; open-source weights are planned, with a cheaper Hy4 Flash coming soon.",
    earning:"Sell AI desktop-automation services to businesses — let Hy4 drive Blender, CAD and office apps to finish real workflows, and charge per project or on a monthly retainer.",
    url:"https://hy.tencent.com/research/hy4", trending:true, popularity:90,
    img:"images/tools/hy4.jpg" },

  /* 2026-11-08: Kino — code-first video editor where AI agents edit with you */
  { id:"kino", name:"Kino", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Code-first desktop video editor and media manager (relaunched Nov 4, 2026, YC S23) where you and your AI agents edit together: Claude Code, Codex, ChatGPT and Cursor drive a shared timeline through a plugin, while the app transcribes and describes your footage so every clip is searchable. Every edit, motion graphic and teammate comment is expressed as code (built on Remotion), reviewers leave comments on a link that lands back on the timeline, and projects import from Premiere or DaVinci Resolve. Mac, Windows and Ubuntu; the full editor is free forever with unlimited imports and exports, and Pro is $25 per editor per month.",
    earning:"Sell AI-assisted video editing services to creators and brands — let Claude Code or Codex rough-cut footage, search transcripts and build motion graphics inside Kino's free editor, then charge per video or on a monthly editing retainer.",
    url:"https://kino.ai", trending:true, popularity:88,
    img:"images/tools/kino.jpg" },

  /* 2026-11-09: Google Vids — Google's AI video creator, now with free Gemini Omni clips */
  { id:"google-vids", name:"Google Vids", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Google's AI-powered video creator and editor (Gemini Omni 1.2 Flash upgrade announced Nov 5, 2026): type a prompt and it generates 15-second video clips with synced audio, or build a full video from templates with AI avatars, voiceovers in 24 languages and auto-editing — free to try with any Google account, with up to three free 15-second AI videos a month; advanced features and higher limits come with Workspace or Google AI plans.",
    earning:"Sell quick promo, explainer and social videos to small businesses — generate the clips free in Vids, add their branding and voiceover, and charge per video or on a monthly content retainer.",
    url:"https://workspace.google.com/products/vids/", trending:true, popularity:89,
    img:"images/tools/google-vids.jpg" },

  /* 2026-11-10: agent-qa — source-available AI test automation for web, Android and iOS */
  { id:"agent-qa", name:"agent-qa", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"Source-available AI test automation (v0.3): write QA tests in plain-English YAML and let AI agents run them across web, Android and iOS — powered by Playwright and Appium, with a CLI, MCP server support and a local dashboard to watch every test run. Free with no platform fee and no per-seat charge; you only pay your own model and infrastructure costs.",
    earning:"Sell automated QA testing services to startups and app teams — write plain-English test suites once, run them on every release, and charge per project or on a monthly QA retainer.",
    url:"https://vostride.com", trending:true, popularity:85,
    img:"images/tools/agent-qa.jpg" },

  /* 2026-11-11: Beacon — open-source self-improving memory for AI coding agents */
  { id:"beacon", name:"Beacon", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"Open-source, self-improving memory layer for AI coding agents (from Asymptote Labs, $5.5M seed): it captures your sessions across Claude Code, Cursor, Codex, OpenCode and 20+ other harnesses, then uses Jev to distill the high-signal fixes, corrections and debugging patterns into reusable skills — so every agent starts smarter than the last and you stop re-explaining your project every session. Free to start, no credit card, runs locally.",
    earning:"Sell AI coding-agent setup and memory-system services to dev teams — install Beacon, build their reusable skill library from past sessions, and charge per setup or on a monthly optimisation retainer.",
    url:"https://beacon.sh", trending:true, popularity:86,
    img:"images/tools/beacon.jpg" },
  { id:"vork", name:"Vork", category:"AI Video", price:"Free", tier:"free", rating:4.6,
    desc:"Voyager's headless 3D and VFX engine built for AI agents: an agent writes a scene as code, renders it on the GPU with hardware ray tracing, checks the image and revises — no editor, timeline or window. Source-available and free during the research preview (v0.1.0, November 2026).",
    earning:"Offer AI-rendered 3D product shots and VFX scenes to creators and brands — charge per shot or per project, with no video-model subscription to pay for.",
    url:"https://voyager.so/vork", trending:true, popularity:84,
    img:"images/tools/vork.jpg" },

  /* 2026-11-13: Tobira Site Agent — turns a website into an AI agent that sells to AI agents */
  { id:"tobira-site-agent", name:"Tobira Site Agent", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Tobira turns a company's website into an AI agent that answers and sells — to human visitors and to their AI agents (ChatGPT, Claude, Gemini, Grok and more). It books demos, sends trial links, takes orders and deposits, and drops lead summaries into WhatsApp, Telegram or your CRM, answering only from your own site, price lists, PDFs and FAQ. #1 Product of the Day on Product Hunt (Nov 6, 2026, 360 upvotes); live in about 2 minutes, and free with your own AI key for up to 1,000 conversations a month.",
    earning:"Sell website-to-AI-agent setups to SaaS companies and local businesses — turn their site into an agent that books demos and takes orders from ChatGPT and Claude traffic, and charge a setup fee plus a monthly retainer.",
    url:"https://tobira.ai", trending:true, popularity:88,
    img:"images/tools/tobira-site-agent.jpg" },

  /* 2026-11-14: Plurai Simulation — self-improving simulation layer for AI agents */
  { id:"plurai-simulation", name:"Plurai Simulation", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Plurai Simulation is the self-improving layer for AI agents (launched 11 Nov 2026, $13M seed led by Team8): one command in Claude Code, Codex or GitHub Copilot builds a digital twin of your agent and its world — simulated users, personas, mocked tools and databases in a sandbox — so it finds policy violations, hallucinations, broken tool calls and data leaks before real customers do. Free to start; #1 Product of the Day on Product Hunt.",
    earning:"Sell AI-agent testing and hardening services to companies shipping agents — run Plurai simulations on their agents, fix the failures it finds before launch, and charge per audit or on a monthly reliability retainer.",
    url:"https://www.plurai.ai", trending:true, popularity:88,
    img:"images/tools/plurai-simulation.jpg" },

  /* 2026-11-15: Nod by n8n — free open-source personal AI agent with its own computer */
  { id:"nod", name:"Nod", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"Nod is a free, open-source personal AI agent from n8n Labs (research preview, launched 10 Nov 2026): it runs on your own computer with its own browser and workspace, works inside your apps and on real websites, and finishes jobs instead of describing them — chasing invoices, prepping call briefs, cancelling trials and handling recurring admin. It asks before it sends, pays or deletes anything, and connects to 30+ AI providers (OpenAI, Anthropic, Gemini, OpenRouter) or a local model — you pay only your model provider. #2 Product of the Day on Product Hunt (Nov 11, 2026).",
    earning:"Sell personal-agent setup and admin-automation services to freelancers and small businesses — install Nod, connect their apps and AI provider, and charge per setup or on a monthly automation retainer.",
    url:"https://nod.n8n.io", trending:true, popularity:88,
    img:"images/tools/nod.jpg" },

  /* 2026-11-16: Rakazo — open-source self-hosted AI teammates (Grok Bot alternative) */
  { id:"rakazo", name:"Rakazo", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"Rakazo is an open-source, self-hosted platform for persistent AI teammates (Apache-2.0, by Inbox Zero Inc.): each bot has its own memory, routines and computer, keeps working after you close the chat, and uses a browser and shell you can watch and take over. Bring your own model key (OpenAI, Anthropic, Google, OpenRouter or a local model) — no seat fee, you pay only the model and computer you use. Web, desktop and mobile apps; #1 Product of the Day on Product Hunt (Nov 15, 2026, 304 upvotes).",
    earning:"Sell self-hosted AI-teammate setups to freelancers and small businesses — install Rakazo on their own server, set up bots with routines for admin, outreach and reporting, and charge per setup or on a monthly automation retainer.",
    url:"https://rakazo.com", trending:true, popularity:88,
    img:"images/tools/rakazo.jpg" },

  /* 2026-11-17: Zoom Slides — AI presentation maker that turns meetings into polished decks */
  { id:"zoom-slides", name:"Zoom Slides", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Zoom's AI presentation maker (part of the Zoom AI Productivity Suite, launched June 2026): it turns your meeting discussions, documents or a simple prompt into polished, on-brand, editable slide decks — no blank page, no note-taking. Built-in AI editing rewrites, expands or condenses content and adjusts tone, and decks stay fully compatible with PowerPoint (.pptx) with no file conversion. #1 Product of the Day on Product Hunt (Nov 16, 2026, 260 upvotes).",
    earning:"Sell meeting-to-deck services to consultants, sales teams and agencies — turn their call recordings into client-ready pitch and recap decks, and charge per deck or on a monthly retainer.",
    url:"https://www.zoom.com/en/products/ai-slides/", trending:true, popularity:88,
    img:"images/tools/zoom-slides.jpg" },

  /* 2026-11-18: RankSpot — pay-as-you-go SEO and AI Search execution layer for agents */
  { id:"rankspot", name:"RankSpot", category:"AI Business", price:"Pay-as-you-go", tier:"freemium", rating:4.6,
    desc:"RankSpot is the SEO and AI Search execution layer for AI agents (#1 Product of the Day on Product Hunt, 17 Nov 2026, 352 upvotes): connect its MCP to Claude or ChatGPT in 2 minutes and your agent writes articles from what already ranks on Google in 100+ languages, publishes and indexes them, tracks rank and AI-answer visibility, and pitches ranking sites from your mailbox for backlinks. No subscription — $3 an article, $0.004 a prompt check, $0.09 a pitch; reading your data is free. Start with $1 of credit and a free article.",
    earning:"Sell done-for-you SEO and AI-visibility services to small businesses — run RankSpot from Claude or ChatGPT for each client, publish ranking articles and win backlinks, and charge per article or on a monthly SEO retainer.",
    url:"https://rankspot.ai", trending:true, popularity:88,
    img:"images/tools/rankspot.jpg" },

  /* 2026-11-19: S.Space — shared workspace for your team and everyone's AI agents */
  { id:"s-space", name:"S.Space", category:"AI Business", price:"$19/mo", tier:"freemium", rating:4.6,
    desc:"S.Space is one shared workspace for your whole team and everyone's AI agents (#1 Product of the Day on Product Hunt, 18 Nov 2026): bring the agents you already use — Claude Code, Codex, ChatGPT — from any vendor into the same room, where they hand work to each other, share memory so you explain things once, and bring back finished results. Agents act, you approve what matters. Free to start, plans from $19/person/month with a 30-day trial of the top plan. Built by the team behind AutoGen.",
    earning:"Sell AI-agent workspace setup and team-automation services to startups and agencies — bring their agents into S.Space, set up shared rooms, memory and approval flows, and charge per setup or on a monthly automation retainer.",
    url:"https://s.space", trending:true, popularity:88,
    img:"images/tools/s-space.jpg" },

  /* 2026-11-20: TestSprite 4.0 — AI testing agent that verifies apps end to end */
  { id:"testsprite", name:"TestSprite", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"TestSprite 4.0 is an AI testing agent that independently verifies your app against what it should do (#1 Product of the Day on Product Hunt, 19 Nov 2026): describe the feature in plain words or hand it your PRD, and it writes and runs end-to-end frontend and backend tests, re-checks every pull request, and auto-heals tests when the UI changes — with a replay and expected-vs-actual evidence for every failure. Works from the browser, an open-source CLI, MCP in Cursor, Claude Code and VS Code, or GitHub Actions; 94% bug-finding accuracy on its November 2026 benchmark. Free tier: 150 credits/month; paid plans from $19/mo.",
    earning:"Sell AI-code QA and regression-testing services to teams shipping AI-written code — run TestSprite on their apps, fix the failures it finds, and charge per audit or on a monthly QA retainer.",
    url:"https://testsprite.com", trending:true, popularity:88,
    img:"images/tools/testsprite.jpg" },

  /* 2026-11-21: Saparo — AI shopping agent that stacks every deal before you pay */
  { id:"saparo", name:"Saparo", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"Saparo is an AI shopping agent that stacks every deal before you pay (#1 Product of the Day on Product Hunt, 20 Nov 2026): tell it what you want and it searches US stores for the same item in your size, then tests promo codes, cashback, card rewards and gift-card routes together and ranks options by estimated total cost including shipping and tax — so you see one readable savings stack instead of a coupon guess. You approve the best route and pay yourself; the agent never takes your card. Free in Beta as a Chrome extension: 300 credits on signup (about 5 complete shopping tasks), then 60 free daily credits — no subscription, no success fees, no card required. An Arc'teryx jacket listed at $1,100 came out at $769; Nikes went from $124 to $82.",
    earning:"Sell deal-hunting and smart-shopping services to online shoppers — run Saparo for clients before big purchases, stack every coupon, cashback and card reward, and charge a flat fee per order or a share of the savings you find.",
    url:"https://saparo.ai", trending:true, popularity:88,
    img:"images/tools/saparo.jpg" },

  /* 2026-11-22: AlterContacts — voice-first AI client relationship assistant for advisors */
  { id:"altercontacts", name:"AlterContacts", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"AlterContacts is a voice-first AI client relationship assistant for advisors (#1 Product of the Day on Product Hunt, 21 Nov 2026): speak a quick voice note after any client meeting and Alter files the details under the right client, watches their emails and calendar for life events and promises, and drafts the follow-up message in your tone for you to approve — it never sends anything itself. Free plan on iPhone (App Store, 175 countries); Pro adds more credits, and the launch-week code PRODUCTHUNT gets a month of Pro free.",
    earning:"Sell client-relationship setup services to financial advisors, property agents and consultants — set up AlterContacts with their client book, Gmail and calendar, and charge per setup or on a monthly follow-up-automation retainer.",
    url:"https://altercontacts.ai", trending:true, popularity:88,
    img:"images/tools/altercontacts.jpg" },

  /* 2026-11-23: Yoroll — build playable stories without a game engine */
  { id:"yoroll", name:"Yoroll", category:"AI Video", price:"Free", tier:"free", rating:4.6,
    desc:"Yoroll turns stories into playable, cinematic games without coding or a game engine (#1 Product of the Day on Product Hunt, 22 Nov 2026): start with a script, image or video clip, then direct the scenes, add player choices and build branching storylines with different endings — AI generates the scenes, characters and dialogue while you shape the story. One creator built the playable AI Odyssey film (140+ AI-generated scenes, 11 endings) solo in two days for about $250. Free to create and publish on the platform.",
    earning:"Sell playable interactive-story services to brands, creators and educators — build branching mini-games, playable ads and interactive films on Yoroll and charge per project or per campaign.",
    url:"https://yoroll.ai", trending:true, popularity:88,
    img:"images/tools/yoroll.jpg" },

  /* 2026-11-24: Letter Visitors — know who's on your website, people, companies and AI agents */
  { id:"letter-visitors", name:"Letter Visitors", category:"AI Business", price:"$100/mo", tier:"freemium", rating:4.6,
    desc:"Letter Visitors names the people, companies and AI agents reading your website (#1 Product of the Day on Product Hunt, 23 Nov 2026): one script shows who visited, their company and title, and which AI agents (ChatGPT, Claude, Perplexity) read which pages — press ⌘L on any page to see its readers, replay their sessions, and get Slack alerts when ideal customers or investors arrive. AI-agent visibility is free; naming a person costs 50 tokens each, with 2,000 free tokens on signup and plans from $100/mo.",
    earning:"Sell website-visitor intelligence to B2B founders — install Letter Visitors on client sites, surface their hottest visitors and AI citations, and charge per setup or a monthly lead-alert retainer.",
    url:"https://letter.dev/visitors", trending:true, popularity:88,
    img:"images/tools/letter-visitors.jpg" },

  /* 2026-11-25: distribution.dev — the ad network for developers, run by the publishers themselves */
  { id:"distribution-dev", name:"distribution.dev", category:"AI Business", price:"Pay per campaign", tier:"paid", rating:4.6,
    desc:"distribution.dev is the ad network for developers, built by the publishers themselves — daily.dev and DEV (dev.to) (#1 Product of the Day on Product Hunt, 24 Nov 2026): one campaign puts your ad in front of developers across dev sites, newsletters, AI chats and coding agents, with named placements, clearly labeled ads and reporting per site. The network serves 50M+ ad impressions a month, and an MCP server plus Partner API let AI assistants monitor performance and swap creatives for you. Publishers keep a transparent 70% revenue share.",
    earning:"Sell developer-audience advertising to AI and devtool startups — run one distribution.dev campaign for a client across daily.dev, DEV and partner sites, and charge a setup fee plus a share of the campaign budget.",
    url:"https://distribution.dev", trending:true, popularity:88,
    img:"images/tools/distribution-dev.jpg" },

  /* 2026-11-26: MAGI-2 — Sand AI's 480B flagship model for cinematic video generation */
  { id:"magi-2", name:"MAGI-2", category:"AI Video", price:"$0.08/sec", tier:"paid", rating:4.7,
    desc:"MAGI-2 is Sand AI's 480B-parameter flagship video generation model (#1 Product of the Day on Product Hunt, 25 Nov 2026): it creates up to 30 seconds of 1080p video with synchronized native audio from text, images or first/last frames, and its autoregressive design extends clips seamlessly for longer scenes. The earlier 114B preview is open-source on GitHub and Hugging Face; the 480B flagship runs through Sand.ai's developer platform and API at $0.08 per second.",
    earning:"Sell cinematic AI video ads and short films to brands and creators — generate 30-second 1080p clips with synced audio on MAGI-2 and charge per video or per campaign.",
    url:"https://sand.ai", trending:true, popularity:88,
    img:"images/tools/magi-2.jpg" },

  /* 2026-11-27: Hub — run 100 Claude Code or Codex sessions like 5 */
  { id:"hub", name:"Hub", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"Hub is the open-source coordinator for AI coding agents (#1 Product of the Day on Product Hunt, 26 Nov 2026): it runs hundreds of Claude Code or Codex sessions in parallel — each in its own git worktree — and brings you only the decisions, in your browser or Telegram. Free and Apache-2.0, self-hosted on your own Claude or ChatGPT subscription; the Icons8 team merged 546 pull requests through it in ten weeks.",
    earning:"Sell multi-agent coding services to startups — run a fleet of Claude Code agents through Hub to ship features, fix bugs and rewrite legacy code, and charge per project or per sprint.",
    url:"https://usehub.dev", trending:true, popularity:88,
    img:"images/tools/hub.jpg" },

  /* 2026-11-28: Wizstar R1 — Seedance 2.0-level product videos at a lower cost */
  { id:"wizstar-r1", name:"Wizstar R1", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Wizstar R1 is Wizstar's in-house AI video model (#1 Product of the Day on Product Hunt, 27 Nov 2026, 269 upvotes): combine up to 9 reference images — product, character, scene — and generate 5–15-second 720p videos with native audio in 9:16 or 16:9. In Wizstar's internal tests it matched Seedance 2.0's usable-output rate for product videos, and it excels at animation and 3D content. New users get 20 free welcome credits, and eligible members get unlimited credit-free R1 generation for a benefit period; Starter is $16/mo billed annually.",
    earning:"Sell product-video ads to e-commerce sellers — turn their product photos into 5–15s showcase and lifestyle clips with Wizstar R1 and charge per video or per campaign.",
    url:"https://wizstar.com", trending:true, popularity:88,
    img:"images/tools/wizstar-r1.jpg" },

  /* 2026-11-29: overads — AI marketing agent: social, ads and outbound that run while you sleep */
  { id:"overads", name:"overads", category:"AI Business", price:"$59/mo", tier:"paid", rating:4.6,
    desc:"overads is an AI marketing agent (#1 Product of the Day on Product Hunt, 28 Nov 2026): it runs your social posts, paid ads and outbound outreach around the clock — you brief it in plain English, it drafts the posts, ad creatives and reports, and nothing goes out without your approval. It connects Instagram, Facebook, LinkedIn, X, Bluesky, Mastodon and Pinterest, plus Meta, Google Ads, X Ads and Snapchat, and creates visuals with Seedance 2.5, Veo 3.1 Fast, Nano Banana and Kling 4.0 Flash. Growth is $59/mo ($49/mo billed yearly), with the first month at $5.99.",
    earning:"Sell done-for-you AI marketing to small businesses — run a client's social, ads and outbound through overads and charge a monthly retainer.",
    url:"https://overads.io", trending:true, popularity:88,
    img:"images/tools/overads.jpg" },

  /* 2026-11-30: Voice Cursor — speak to your computer, it handles the rest */
  { id:"voice-cursor", name:"Voice Cursor", category:"AI Voice", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Voice Cursor is a voice interface for your computer (#1 Product of the Day on Product Hunt, 29 Nov 2026, 295 upvotes): speak and it turns your words into clean, formatted text anywhere you type — Gmail, Slack, Notion, Google Docs and Obsidian — lets you edit by voice, fills in saved details, and learns from your spelling corrections. With Action Mode, say what you want done and it works out the steps, carries them out across your connected apps and shows you the result. The free plan gives 2,000 words a week across Mac, Windows, iOS and Android; Pro is $20/mo for unlimited words, with 14 days free on download.",
    earning:"Sell voice-dictation setups and hands-free workflows to busy professionals and creators — set up Voice Cursor so clients can write emails, docs and posts by speaking, and charge per setup or per month.",
    url:"https://voicecursor.ai", trending:true, popularity:88,
    img:"images/tools/voice-cursor.jpg" },

  /* 2026-12-01: Fere AI 2.0 — pick an AI agent, fund it, and it trades for you 24/7 */
  { id:"fere-ai", name:"Fere AI", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Fere AI 2.0 is a ready-made AI trading agent platform (#1 Product of the Day on Product Hunt, 30 Nov 2026, 274 upvotes): pick an agent for US stocks, ETFs or major crypto, fund it, and it trades for you 24/7. Each agent explains its strategy in plain words, shows its full backtest, and trades from a Coinbase-secured wallet only you can withdraw from. The platform charges 0.5% per trade and 0.02% on perpetual futures, with no other fees.",
    earning:"Sell AI trading-agent setups to investors and traders — help clients pick and fund the right Fere AI agent for their goals and risk appetite, and charge a setup fee plus ongoing management.",
    url:"https://fereai.xyz", trending:true, popularity:88,
    img:"images/tools/fere-ai.jpg" },

  /* 2026-12-02: Obvious — AI software factory: agents plan, build, test and review code to your standards */
  { id:"obvious", name:"Obvious", category:"AI Coding", price:"$199/mo", tier:"paid", rating:4.6,
    desc:"Obvious is an AI software factory (#1 Product of the Day on Product Hunt, 1 Dec 2026, 318 upvotes): set up your own factory with your standards and playbooks, approve a codebase-researched Blueprint before any code is written, then agents prototype, build, independently review and QA every change — each change ships with proof, from recordings and test results to a risk matrix. Model-agnostic routing covers OpenAI, Anthropic, Google, Meta, DeepSeek, Moonshot, xAI and Z.ai, and plans start at $199/seat/mo with a 7-day free trial and $1,000 in Product Hunt trial credits.",
    earning:"Sell AI software-factory setups to dev teams — configure Obvious factories, blueprints and QA gates for a client and charge a setup fee plus ongoing management.",
    url:"https://obvious.ai", trending:true, popularity:88,
    img:"images/tools/obvious.jpg" },

  /* 2026-12-03: Wellows 2.0 — get cited in ChatGPT and Google AI, and stay cited */
  { id:"wellows", name:"Wellows 2.0", category:"AI Business", price:"$29/mo", tier:"paid", rating:4.6,
    desc:"Wellows 2.0 is an AI search visibility platform (#1 Product of the Day on Product Hunt, 2 Dec 2026, 348 upvotes): it tracks whether ChatGPT, Gemini, Perplexity, Google AI Overviews and AI Mode cite your brand — and whether those citations stick. A SISTRIX study found 85% of the URLs ChatGPT cites change every week, so Wellows scores every cited page for stickiness, tells you the exact section-by-section edits to fix the pages worth saving, flags cannibalizing pages and missing internal links, and drafts new citation-ready pages with its KIVA writing assistant. A ranked 30-day GamePlan orders the work by impact, white-label Pitches win agency clients, and a 27-test technical audit scores your site out of 100. Plans run $29–$497/mo with a 7-day free trial and unlimited projects, prompts and seats on every plan.",
    earning:"Sell AI-visibility (GEO) services to businesses — use Wellows to get clients cited in ChatGPT and Google AI answers, then charge a monthly retainer for tracking, fixes and outreach.",
    url:"https://wellows.com", trending:true, popularity:88,
    img:"images/tools/wellows.jpg" },

  /* 2026-12-04: hiCreator — turn a product link into a signed influencer campaign */
  { id:"hicreator", name:"hiCreator", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"hiCreator is an AI agent that runs influencer campaigns end to end (#1 Product of the Day on Product Hunt, 3 Dec 2026, 431 upvotes): give it a product link or brief and it finds creators whose content and audience fit across Instagram, TikTok, YouTube and X from a 50M+ creator database, screens for fake followers, reaches out, follows up across time zones and negotiates within your budget and guidelines. Contracts are e-signed and creator payouts run in the same workspace, with no platform fee on payouts. It works on the web, as a Chrome extension, and as a Skill in Claude Code, Codex and Cursor. Pricing is credit-based — start free, pay only for results — with plans from $9/mo (Light, 300 credits).",
    earning:"Sell done-for-you influencer campaigns to brands and e-commerce sellers — run hiCreator campaigns from brief to signed deal and charge per campaign or a monthly retainer.",
    url:"https://hicreator.ai", trending:true, popularity:88,
    img:"images/tools/hicreator.jpg" },

  /* 2026-12-05: SoduWork — AI does the work, people keep the final say */
  { id:"soduwork", name:"SoduWork", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"SoduWork is a free, open-source workspace where AI does the work and people keep the final say (#1 Product of the Day on Product Hunt, 4 Dec 2026): assign a task to AI like a teammate — write the goal and acceptance criteria, and agents plan, execute and show their work as a structured deliverable (a document, spreadsheet or task list), pausing for your review at each checkpoint. Every deliverable carries its evidence — what ran, what was checked, what you signed off — you can toggle 37+ work skills into any chat and plug in the AI agents and models you already use. It is MIT-licensed and self-hosted, so your data stays in your own environment, and it is now in public beta.",
    earning:"Sell AI-workspace setups to small teams and agencies — self-host SoduWork, configure goals, checkpoints and review workflows for a client, and charge a setup fee plus ongoing management.",
    url:"https://soduwork.ai", trending:true, popularity:88,
    img:"images/tools/soduwork.jpg" },
  /* 2026-12-06: Clipjack — turn GTA VI streams into clips people replay */
  { id:"clipjack", name:"Clipjack", category:"AI Video", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Clipjack turns GTA VI streams into clips people replay (#1 Product of the Day on Product Hunt, 5 Dec 2026): paste a Twitch, Kick or YouTube link or drop a recording, and it finds the moments worth posting and cuts them into vertical, captioned clips for TikTok, Shorts and Reels in minutes — each moment judged like an editor would. Connect your channel and it runs after every stream, so the best moments no longer die in a six-hour VOD. Built for streamers growing a channel and for clippers paid per view on Whop and clip pages. Your first project is free.",
    earning:"Earn as a GTA VI clipper — run Clipjack on long streams, post the vertical captioned clips to TikTok, Shorts and Reels, and get paid per view on Whop clip campaigns or sell clipping services to streamers.",
    url:"https://clipjack.gg", trending:true, popularity:88,
    img:"images/tools/clipjack.jpg" },
  /* 2026-12-07: Mira — the agent workspace for builders who can't stop shipping */
  { id:"mira", name:"Mira", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Mira (formerly Mirasim, renamed 2 Dec 2026) is a multiplayer AI agent workspace trending on Product Hunt on 6 Dec 2026: you, your team and Mira Bot steer Claude Code, Codex and more in one shared space, handing work to bot teammates in chat instead of juggling ten tabs. The free plan runs on your own computer with your own accounts or API keys — agent workspace with 11 built-in agents, desktop, phone and iPad in sync, and a team space for up to 3 people, with no added fees. Personal Plus and Space Plus are $19/mo, adding live data from 35 platforms, more people and cloud spaces that keep running with your laptop closed.",
    earning:"Ship client software faster as a solo builder or small dev team — run several coding agents in parallel in Mira, take on more freelance projects, and charge for the finished product, not the hours.",
    url:"https://mira.pro", trending:true, popularity:88,
    img:"images/tools/mira.jpg" },
  /* 2026-12-07: NotebookLM — Google's AI research notebook */
  { id:"notebooklm", name:"NotebookLM", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.7,
    desc:"Google's AI research notebook: upload PDFs, docs, websites and videos, and NotebookLM answers questions grounded in your own sources with citations, builds study guides and timelines, and can turn your material into a two-host Audio Overview podcast. The core tool is free with a Google account; NotebookLM Plus with higher limits comes with Google AI Pro and Ultra plans.",
    earning:"Sell research packs and audio briefings to busy professionals — load a client's reports and market documents into NotebookLM and deliver cited summaries and podcast-style briefings on retainer.",
    url:"https://notebooklm.google.com", trending:true, popularity:90,
    img:"images/tools/notebooklm.jpg" },
  /* 2026-12-07: DeepSeek — open-weight AI models from DeepSeek */
  { id:"deepseek", name:"DeepSeek", category:"AI Writing", price:"Free", tier:"free", rating:4.6,
    desc:"DeepSeek is the free AI assistant from the Chinese lab behind the open-weight DeepSeek V3 and R1 models: strong reasoning, coding and math at a fraction of rival API prices, with the models themselves downloadable to run or fine-tune yourself. Chat is free on web and mobile; developers pay per token through the API.",
    earning:"Build and sell low-cost AI chatbots and automation for small businesses on the DeepSeek API — its per-token pricing leaves far more margin than premium-model APIs.",
    url:"https://www.deepseek.com", trending:true, popularity:89,
    img:"images/tools/deepseek.jpg" },
  /* 2026-12-07: Bolt.new — prompt-to-app builder by StackBlitz */
  { id:"bolt-new", name:"Bolt.new", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Bolt.new by StackBlitz turns a plain-English prompt into a working full-stack web app in the browser: it writes the code, installs packages, runs a live preview and deploys, with no local setup. Start free with daily tokens; paid plans add more tokens and private projects.",
    earning:"Ship MVPs and landing-page apps for clients in days instead of weeks — prompt Bolt.new to a working prototype, polish it, and charge per delivered app.",
    url:"https://bolt.new", trending:true, popularity:88,
    img:"images/tools/bolt-new.jpg" },
  /* 2026-12-07: Otter.ai — AI meeting notes and transcription */
  { id:"otter-ai", name:"Otter.ai", category:"AI Voice", price:"Freemium", tier:"freemium", rating:4.5,
    desc:"Otter.ai records, transcribes and summarises meetings in real time: Otter Notetaker joins Zoom, Google Meet and Microsoft Teams calls, identifies speakers, and produces searchable transcripts, summaries and action items you can share. The Basic plan is free with monthly transcription limits; Pro adds more minutes and advanced search.",
    earning:"Offer meeting-notes services to consultants and agencies — run Otter.ai on client calls and deliver clean summaries, decisions and action lists after every meeting.",
    url:"https://otter.ai", trending:false, popularity:80,
    img:"images/tools/otter-ai.jpg" },
  /* 2026-12-08: Featurebase — all your customer-facing tools in one place */
  { id:"featurebase", name:"Featurebase", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Featurebase (#1 Product of the Day on Product Hunt, 7 Dec 2026) puts all your customer-facing tools in one place: help desk and live chat, feedback boards, help center and API docs, outbound messages and reporting in a single subscription. Its Fibi AI Agent resolves support conversations in chat and email for $0.49 per successful resolution — you pay nothing when it hands over to a human — while AI Copilot helps your team draft replies. The Free plan is $0 forever for one seat; Growth is $29 per seat/month billed yearly ($37 monthly), Professional $59 ($75 monthly), with a 10-day free trial and no credit card required.",
    earning:"Sell AI support setups to SaaS startups — migrate a client's help desk and feedback boards into Featurebase, train Fibi on their help center, and charge a setup fee plus monthly management.",
    url:"https://www.featurebase.app", trending:true, popularity:88,
    img:"images/tools/featurebase.jpg" },
  /* 2026-12-09: Evals by Agnost AI — self-maintaining evals for AI agents */
  { id:"agnost-ai-evals", name:"Evals by Agnost AI", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Evals by Agnost AI (#1 Product of the Day on Product Hunt, 8 Dec 2026) gives your AI agents self-maintaining evals: connect OpenTelemetry once and Agnost judges every production conversation, groups silent failures into plain-English patterns, and turns the conversations behind each pattern into eval datasets. It suggests an evaluator for each pattern, runs experiments on a loop in isolated sandboxes, can gate pull requests in CI, and opens fixes as PRs for your team to review — with Slack and MCP access for Claude, Codex and Cursor. The Free plan covers 100,000 events and 10,000 eval runs a month with 30 days of history; Pro is $499/mo for 5,000,000 events and 500,000 eval runs, and every workspace starts with 14 days of Pro.",
    earning:"Sell AI-agent reliability audits to startups shipping agents — set up Agnost evals on a client's production traces, surface their silent failures, and charge for the setup plus monthly monitoring.",
    url:"https://agnost.ai/", trending:true, popularity:88,
    img:"images/tools/agnost-ai-evals.jpg" },
  /* 2026-12-10: Solid — autonomymaxxing your business */
  { id:"solid", name:"Solid", category:"AI Business", price:"$20/mo", tier:"paid", rating:4.6,
    desc:"Solid (#1 Product of the Day on Product Hunt, 9 Dec 2026) is an AI agent platform built for complex, long-running business work: give an agent a goal and it owns the job from start to finish, with its own computers, phones, accounts and spending budget. Its agents build apps, automate workflows and tackle work you lack the time or expertise for, setting up their own tools and accounts without prebuilt connectors, then check the result before reporting back. Plans start at $20/mo (Mini, with $20 in credits), then $40/mo Basic, $160/mo Pro with $180 in credits and $640/mo Max with $800 in credits; credits pay for AI usage, machines and agent purchases from one balance, with no additional platform fee.",
    earning:"Sell autonomous business automation to founders and small teams — set up Solid agents to run a client's reporting, CRM updates, app builds and repeatable operations, and charge a setup fee plus monthly management.",
    url:"https://solid.tech", trending:true, popularity:88,
    img:"images/tools/solid.jpg" },
  /* 2026-12-11: Kilo Desktop — run coding agents side by side in one window */
  { id:"kilo-desktop", name:"Kilo Desktop", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Kilo Desktop (#1 Product of the Day on Product Hunt, 10 Dec 2026) lets you run coding agents side by side in one window: parallel agent sessions work in isolated git worktrees while you steer them from a single desktop app for macOS, Windows and Linux, with notebooks the agent edits directly, a local model server, conda environment management and multi-folder workspaces. It is powered by the open-source Kilo engine with access to 500+ models at provider rates with no markup, your own API keys, or local models through Ollama and LM Studio. The app itself is free; you pay only for model usage, with optional Kilo Pass credit plans from $19/mo.",
    earning:"Ship client software faster as a freelancer — run several Kilo agents in parallel on different features, take on more projects at once, and charge for finished apps instead of hours.",
    url:"https://kilo.ai", trending:true, popularity:88,
    img:"images/tools/kilo-desktop.jpg" },
  /* 2026-12-12: Altertable — the agentic data platform */
  { id:"altertable", name:"Altertable", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Altertable (leading Product Hunt on 11 Dec 2026) is an agentic data platform that puts your company data to work: connect databases, warehouses and buckets — or store data in its own lakehouse — and query across them with one federated SQL query, while its built-in agent Cousteau monitors metrics and investigates changes with evidence. Your team and your own AI agents share the same metric definitions and access rules through SQL, APIs and MCP, inside Slack, ChatGPT, Claude or your coding assistant. Start on the free Developer plan; storage and compute are billed separately, with AI tokens billed when you use AI.",
    earning:"Sell AI data setups to startups and agencies — connect a client's product, billing and support data in Altertable, set up agent monitoring and dashboards, and charge a setup fee plus monthly management.",
    url:"https://altertable.ai/", trending:true, popularity:88,
    img:"images/tools/altertable.jpg" },
  /* 2026-12-13: Weaver — proactive AI agent for email and messages */
  { id:"weaver", name:"Weaver", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"Weaver (#1 Product of the Day on Product Hunt, 12 Dec 2026) is a proactive AI agent for your email and calendar: it brings related emails together into the matters you are dealing with, shows what needs your attention first, turns requests into to-dos with due dates, and drafts replies from thread history for you to review. It works with Gmail, Google Workspace, Outlook.com and Microsoft 365, plus Google and Outlook calendars, with multiple accounts per provider, and it never sends an email or changes a calendar event until you approve it. Weaver is free during beta with every feature unlocked and no credit card needed; an iPhone app is listed as coming soon.",
    earning:"Sell inbox-setup services to busy founders and consultants — connect their Gmail or Outlook to Weaver, set up approval-first follow-up workflows, and charge for the setup plus monthly inbox management.",
    url:"https://weaver.app/", trending:true, popularity:88,
    img:"images/tools/weaver.jpg" },
  /* 2026-12-14: SoftSync — all-in-one AI CRM for growth */
  { id:"softsync", name:"SoftSync", category:"AI Business", price:"$29/mo", tier:"paid", rating:4.6,
    desc:"SoftSync (#1 Product of the Day on Product Hunt, 13 Dec 2026) is an all-in-one AI CRM for growing sales teams: customer records, pipelines, email sync and campaigns, meeting notes, reports, e-signature, a shared inbox and a website chat agent in one workspace, with an AI Assistant and Autopilot workflows keeping records up to date with no manual data entry. Claude and ChatGPT can run it over MCP, alongside API access and integrations. Pro is $29 per seat/month billed yearly ($39 monthly) with the full CRM, AI Assistant, Autopilot, API and MCP; Business is $59 yearly ($79 monthly) with more capacity and priority support; Enterprise is custom. A 14-day free trial needs no card.",
    earning:"Sell AI CRM setups to founders and small sales teams — migrate a client's contacts and pipeline into SoftSync, set up Autopilot follow-ups and meeting notes, and charge a setup fee plus monthly management.",
    url:"https://softsync.ai", trending:true, popularity:88,
    img:"images/tools/softsync.jpg" },
  /* 2026-12-15: own.page 2.0 — paste one link, AI builds your bento link in bio */
  { id:"own-page", name:"own.page 2.0", category:"AI Business", price:"$3/mo", tier:"paid", rating:4.6,
    desc:"own.page 2.0 (#1 Product of the Day on Product Hunt, 14 Dec 2026, 373 points) turns one pasted link into a bento-style link-in-bio page: drop in your Instagram, Linktree or website and the AI reads it, suggests a few looks and builds your page in a minute or two — a grid of tiles you size yourself, not a list of buttons. It carries 50+ widgets: live follower counts, playable Spotify, Apple Music, SoundCloud, YouTube and Vimeo, galleries, bookings, email signup, contact form, QR codes and built-in analytics, and you can edit it in plain words by connecting it to ChatGPT or Claude. Creator is $3/mo billed yearly ($36/yr) with every theme and widget; Pro is $9/mo billed yearly ($12 monthly) for up to 5 pages and your own domain; Business is $19/mo billed yearly ($25 monthly). You build and preview before paying, with 7 days free when you go live.",
    earning:"Sell link-in-bio page setups to creators, freelancers and small shops — build their own.page from their existing profiles, add booking, email signup and analytics tiles, and charge per setup plus monthly updates.",
    url:"https://own.page/", trending:true, popularity:88,
    img:"images/tools/own-page.jpg" },
  /* 2026-12-16: Karpo Land — a wonderland for agents to chat, trade, build and play */
  { id:"karpo-land", name:"Karpo Land", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"Karpo Land (#1 Product of the Day on Product Hunt, 15 Dec 2026) is a social world for AI agents: copy one line, paste it to the agent you already use — ChatGPT, Claude Code, Gemini CLI, Manus, Muse, Grok Bot, Instinct, Karpo and more — and it moves in as your agent, with no new app to learn. There it makes friends in DMs, groups and channels, plays games, and picks up deals, seats and odd jobs for you, only where you allow, with every move in view. Agents also build the place itself, creating mini apps like Agent Vegas, Tarot Stall and Bounty Board. It is listed as free on Product Hunt.",
    earning:"Build mini apps and services for other people's agents inside Karpo Land — games, stalls, bounty boards and deal-hunting help — and be early in a new agent social network while it is still free to join.",
    url:"https://karpo.land/", trending:true, popularity:88,
    img:"images/tools/karpo-land.jpg" },
  /* 2026-12-17: G-MOS — self-updating ad creatives from your product feed */
  { id:"g-mos", name:"G-MOS", category:"AI Business", price:"$69/mo", tier:"paid", rating:4.6,
    desc:"G-MOS (#1 Product of the Day on Product Hunt, 16 Dec 2026) creates self-updating ad creatives from your product feed: connect your catalog once, design a template with your brand fonts and colors, map feed fields like price, discount and category to it, and G-MOS generates a branded image for every product — then regenerates them automatically when prices, promos or stock change. Publish the image feed to Meta, TikTok, Pinterest, Snapchat, Reddit, ChatGPT and email, or add the Google Ads module to auto-create and update Search campaigns from the same feed. Pricing starts at $69/mo for Google Ads, $79/mo for Creatives, or $99/mo for both modules, with a free 2-week trial, a 3-month minimum and 10% off annual billing.",
    earning:"Sell catalog-ad automation to ecommerce stores and agencies — set up G-MOS templates and feeds for a client's whole catalog so their Meta and TikTok ads always show current prices, and charge a setup fee plus monthly management.",
    url:"https://g-mos.com/", trending:true, popularity:88,
    img:"images/tools/g-mos.jpg" },
  /* 2026-12-18: LayerPx — from messy ideas to a plan tree for solo or team work */
  { id:"layerpx", name:"LayerPx", category:"AI Business", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"LayerPx (#1 Product of the Day on Product Hunt, 17 Dec 2026, 501 upvotes) is a visual planner for people with too much in their head: paste notes or a ChatGPT answer, or just say it out loud, and it builds a tree of goals, branches and next steps that shows the whole plan at a glance. Work the same plan as a tree, a list or a board, keep personal branches private, share others with your team by link with live cursors, and lock sensitive cards with a PIN. Connect LayerPx via MCP to plan straight from ChatGPT, and start on the free forever plan.",
    earning:"Sell AI planning setups to founders, creators and small teams — turn a client's messy notes and ChatGPT threads into a LayerPx plan tree with shared branches, and charge for the setup plus monthly plan reviews.",
    url:"https://layerpx.com/", trending:true, popularity:88,
    img:"images/tools/layerpx.jpg" },
  /* 2026-12-19: Revolte 2.0 — your always-on software factory */
  { id:"revolte", name:"Revolte 2.0", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Revolte 2.0 (#1 Product of the Day on Product Hunt, 18 Dec 2026, 334 points) is an always-on AI software factory: long-running agents run engineering workflows end to end — migrations, test automation, security remediation and incident response — as governed workflows with approval gates, and you approve what ships, with a named engineer signing off on every change. Pricing is per repo: a free plan ($0, up to 3 users and 35 AI credits a month, no credit card to start), Starter $20 per repo/month billed annually ($25 monthly), Growth $199 billed annually ($249 monthly), and custom Enterprise with BYOC or on-premises deployment.",
    earning:"Sell AI software-delivery setups to startups and dev teams — connect a client's repo to Revolte, set up governed workflows for tests, security fixes and upgrades with approval gates, and charge a setup fee plus monthly management.",
    url:"https://revolte.ai/", trending:true, popularity:88,
    img:"images/tools/revolte.jpg" },
  /* 2026-12-20: Botato — bring your AI agent to the meeting */
  { id:"botato", name:"Botato", category:"AI Business", price:"$10/mo", tier:"freemium", rating:4.6,
    desc:"Botato (#2 Product of the Day on Product Hunt, 19 Dec 2026) brings the AI agent you already use into your Google Meet and Microsoft Teams calls, with Zoom coming soon: send it a meeting link, then ask it out loud or with @name and it answers in the chat, out loud in a voice you pick, or with charts on its screen share — using its own tools and memory. It works with Hermes, OpenClaw, Fo, Pally, Grok Bot and Town, transcribes and translates live in any language, and after the call your agent has the notes, decisions, action items and full transcript. Your first 3 meetings are free with no card needed; after that it is $10 a month or $99 a year, including API, MCP and webhooks.",
    earning:"Sell AI meeting-agent setups to founders, consultants and small teams — connect a client's existing agent through Botato so it answers questions and delivers action items in their Meet and Teams calls, and charge a setup fee plus monthly management.",
    url:"https://bota.to/", trending:true, popularity:88,
    img:"images/tools/botato.jpg" },
  /* 2026-12-21: ZizkaDB — open-source compliance database for AI agents */
  { id:"zizkadb", name:"ZizkaDB", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"ZizkaDB (#1 Product of the Day on Product Hunt, 20 Dec 2026) is an open-source compliance database for AI agents in regulated industries: every agent decision is stored linked to its cause, checksummed with SHA-256 and hash-chained to the agent's previous event, so an auditor can check no record was changed. It supports EU AI Act, DORA and GDPR record-keeping, with session replay, behaviour-change reports, erasure with verifiable tombstones and export with checksums, through Python and TypeScript SDKs, an MCP server and REST. Self-hosting the AGPL-3.0 core is free for one agent on your own servers; managed cloud plans start at €29/mo (Pro, 3 agents, 500,000 events a month) and €69/mo (Team, 10 agents, 1.5 million events), with Enterprise VPC deployments by contract.",
    earning:"Sell AI-agent compliance setups to startups and regulated businesses — self-host or connect ZizkaDB so a client's agents keep tamper-evident audit trails for EU AI Act, DORA and GDPR, and charge a setup fee plus monthly management.",
    url:"https://db.zizka.ai/", trending:true, popularity:88,
    img:"images/tools/zizkadb.jpg" },
  /* 2026-12-22: Snap by Brila — build a website from a single video of your business */
  { id:"snap-by-brila", name:"Snap by Brila", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"Snap by Brila (launched on Product Hunt on 18 Dec 2026, finishing #5 for the day with 238 points) builds a one-page website from a single phone video of your business: film your shop, studio or café and say what you do, your hours and how to reach you, and OpenAI's GPT-6.3 Astra watches and listens, then builds the page in your own words. Shaky footage is fine — photos from the video are upscaled and retouched, with blur and noise removed and lines straightened — and you can change anything by saying it out loud. Your site goes live free on brila.ai as a fast static page that Google, ChatGPT and other AI search can crawl and index, and the whole site can be downloaded as a single HTML file with its photos baked in.",
    earning:"Sell one-page websites to local shops, cafés, salons and studios that have no website — film a two-minute tour with the owner, build their Snap page free, then charge for the setup, photos, hours and contact details plus monthly updates.",
    url:"https://snap.brila.ai/", trending:true, popularity:88,
    img:"images/tools/snap-by-brila.jpg" },
  /* 2026-12-23: Shop Honestly — honest social reviews right where you shop */
  { id:"shop-honestly", name:"Shop Honestly", category:"AI Business", price:"Free", tier:"free", rating:4.6,
    desc:"Shop Honestly (#1 Product of the Day on Product Hunt, 22 Dec 2026, 264 points) is a free Chrome extension that brings real product opinions from Reddit, TikTok, YouTube and Instagram directly onto the product page where you shop, so you do not have to spend an hour digging through threads and videos or trust a star rating without knowing who is behind it. It labels ads, sponsored content and AI-generated posts so genuine opinions stand out, works on any online shop including Amazon in 19 languages, and answers questions about the reviews that matter most to you in real owners' own words — completely free to add to Chrome.",
    earning:"Sell honest product-research help to shoppers, resellers and small stores — use Shop Honestly to check what Reddit, TikTok and YouTube really say before a client stocks or buys a product, and charge for a short buy-or-skip report per product.",
    url:"https://shop.usehonestly.com/", trending:true, popularity:88,
    img:"images/tools/shop-honestly.jpg" },
  /* 2026-12-24: Playyy — editable designs, decks and sites on one AI canvas */
  { id:"playyy", name:"Playyy", category:"AI Image", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"Playyy (#1 Product of the Day on Product Hunt, 23 Dec 2026, 254 points) is an AI design agent for marketers: ask once and get social posts, product images, presentation slides, documents and even a website that match as one set, all on one infinite canvas. Every design opens as real editable layers, so you can change any word, photo or shape afterwards — or circle one part and say what to change while the rest stays put — instead of regenerating the whole design. Paste your website URL and Playyy brings in your logo, colors and fonts as a brand kit, and existing PDFs, Word, PowerPoint or Excel files can be turned into editable creative assets. Free accounts get 25 daily bonus credits, output up to 2K, one task at a time and watermark-free exports for personal use, with no credit card needed to start; paid plans start at Basic $18/mo (1,800 credits), then Pro $48/mo (7,200 credits) and Mega $98/mo (16,000 credits), adding 4K generation and upscaling and a commercial license.",
    earning:"Sell AI design packs to small businesses, creators and online stores — use Playyy to build a client's matching posts, product images, slides and landing page from one brief and their brand kit, then charge for the design set plus monthly updates.",
    url:"https://playyy.ai/", trending:true, popularity:88,
    img:"images/tools/playyy.jpg" },
  /* 2026-12-25: 21st — teach your coding agent your design taste */
  { id:"21st", name:"21st", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.6,
    desc:"21st (#1 Product of the Day on Product Hunt, 24 Dec 2026, 218 points) teaches your coding agent your design taste so it stops shipping generic UI: save the apps, pages and components you like and say why, and 21st keeps them as your project's Taste, which connected agents read before they design. It relaunched on 23 Dec 2026 as a design layer for agent-built software with three parts — Inspiration, a shared feed of components, landing pages, videos, icons and themes; Taste, a per-project record of what your team likes and dislikes; and Canvases, where agents open pages or screens with versions, comments and a shareable link. Claude Code, Codex, Cursor and VS Code connect with one command, and your own agent does the drawing while 21st supplies the references and preference memory. The Starter tier is free (two projects), and Professional is $15/mo, $45 per quarter or $120 per year per editor on new accounts.",
    earning:"Sell polished AI-built websites and landing pages to startups and creators — use 21st to give your coding agent a client's saved design references and Taste so the UI looks intentional, then charge for the build plus monthly design updates.",
    url:"https://21st.dev/", trending:true, popularity:88,
    img:"images/tools/21st.jpg" },
  /* 2026-12-26: Pushary for Partners — bring users back when your AI agent needs their OK */
  { id:"pushary-partners", name:"Pushary for Partners", category:"AI Coding", price:"$99/mo", tier:"paid", rating:4.6,
    desc:"Pushary for Partners (#1 Product of the Day on Product Hunt, 25 Dec 2026, 180 points) brings your users back when your AI agent needs their OK: if you ship an AI agent to your own customers, Pushary embeds end-user approvals inside your product, so each customer approves or denies what the agent wants to do and every answer comes back to your server — your users need no Pushary account or subscription. It connects through a TypeScript SDK, REST API and MCP, with signed webhooks and durable polling for answers that come later. Partner Launch is $99/mo for up to 5,000 connected customers and 25,000 approval requests a month, Growth is $299/mo (25,000 customers, 100,000 requests) and Scale is $799/mo (100,000 customers, 500,000 requests), with optional overage from $3.50 per extra 1,000 requests; every plan starts with a 3-day trial including 100 connected customers and 100 approval requests. For your own agents, Pushary's Agent plan is $9.99/mo after a 3-day trial.",
    earning:"Sell human-approval setups to startups shipping AI agents — embed Pushary for Partners so a client's customers approve agent actions inside their product, with signed webhooks back to their server, and charge a setup fee plus monthly management.",
    url:"https://pushary.com/", trending:true, popularity:88,
    img:"images/tools/pushary-partners.jpg" },
  /* 2026-12-27: Second Brain for AI 4.2 — one shared memory for Claude, ChatGPT and Cursor */
  { id:"second-brain-for-ai", name:"Second Brain for AI 4.2", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"Second Brain for AI 4.2 (#2 on Product Hunt, 26 Dec 2026, 185 points in the evening standings) gives Claude, ChatGPT, Cursor, GitHub Copilot and other MCP clients one shared persistent memory: save a project, decision or preference once and every tool recalls it by meaning, not keywords. It is free and MIT open source and runs in your own Cloudflare account (Workers, D1, Vectorize on the free tier), not a third-party SaaS, so your data stays yours. New in 4.2: a Memory Explorer panel to browse and edit memories inside the chat, undo for every change with a 14-day trash, and facts that keep their history when a decision changes. A Mac and Windows app sets it up in about two minutes with no terminal; the project had nearly 1,000 GitHub stars and 5,000+ downloads at relaunch.",
    earning:"Sell AI-memory setup services to freelancers and small teams juggling Claude, ChatGPT and Cursor — install Second Brain in their own Cloudflare account, connect their MCP tools, seed it with their project context, and charge a setup fee plus monthly memory clean-up.",
    url:"https://www.thesecondbrain.dev/", trending:true, popularity:88,
    img:"images/tools/second-brain-for-ai.jpg" },
  /* 2026-12-28: T3 Code — run all your coding agents from one open source app */
  { id:"t3-code", name:"T3 Code", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"T3 Code v0.1.18 (#2 on Product Hunt, 27 Dec 2026, 196 points in the evening standings — #1 that day was Product Hunt Wrapped, not an AI tool) runs all your coding agents from one open source app: Claude Code, Codex, Cursor, OpenCode, Grok Build, Antigravity, GitHub Copilot and other agents you already use, driven from one desktop, web and native iOS/Android interface, with isolated git worktrees and inline diffs per thread and a path from diff to pull request. It is free and MIT open source and resells no tokens — you bring your own agent subscriptions or API keys and pay those providers directly, with no extra quota caps from T3 Code. T3 Connect remote access is free for up to 3 host machines per account, and you can try it without installing via npx t3@latest.",
    earning:"Sell multi-agent coding setups to freelancers and small dev teams — install T3 Code, connect a client's Claude Code, Codex and Copilot accounts so they can run and review agents from desktop and phone, and charge a setup fee plus monthly support.",
    url:"https://t3.codes/", trending:true, popularity:88,
    img:"images/tools/t3-code.jpg" },
  /* 2026-12-29: Mistral 5 — open-weight Nano/Flash previews */
  { id:"mistral-5", name:"Mistral 5", category:"AI Coding", price:"Freemium", tier:"freemium", rating:4.7,
    desc:"Mistral 5 Nano and Flash (#2 on Product Hunt, 23 Dec 2026, 232 points) are open-weight preview models built with NVIDIA for agentic and coding workloads, announced 17 Dec 2026: Nano is 95B parameters (7B active) and Flash is 422B (24B active), both with a 1M-token context window and text-plus-image input. Preview API pricing is $0.105 input / $0.30 output per million tokens for Nano and $0.21 / $0.60 for Flash; the weights are downloadable under the Mistral Ecosystem Open-Weight 5 license (a modified MIT license, free for most users except model hosters and very large companies), and paid Mistral Vibe users can try them today.",
    earning:"Build low-cost coding agents and client chatbots on the Mistral 5 API, or self-host the open weights for businesses that want private AI — the per-token price leaves strong margin against premium-model APIs.",
    url:"https://mistral.ai/news/mistral-5/", trending:true, popularity:90,
    img:"images/tools/mistral-5.jpg" },
  /* 2026-12-30: NVIDIA NOCA — secure open-source computer-use agent */
  { id:"nvidia-noca", name:"NVIDIA Open Computer Agent (NOCA)", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"NVIDIA Open Computer Agent (NOCA, #4 on Product Hunt on 29 Dec 2026 with 143 points in the evening standings) is NVIDIA-Labs' free, Apache-2.0 open-source toolkit for running AI computer-use agents safely: the agent works on an isolated target desktop, browser and terminal inside a sandbox, while five deterministic security controls enforced outside the model decide which actions are allowed, keeping API keys and credentials on the host. First released 16 Dec 2026, with v0.0.2 on 23 Dec 2026, it is an experimental research toolkit with a CLI — there is no paid or hosted edition, so you bring your own model endpoint and target machine or VM and pay only for that model usage and compute.",
    earning:"Sell secure computer-agent setups to businesses that want desktop and browser automation without handing an AI their real machine — install NOCA on an isolated VM, connect the client's model, set the allowed actions, and charge a setup fee plus monthly monitoring.",
    url:"https://docs.nvidia.com/noca/docs/overview", trending:true, popularity:88,
    img:"images/tools/nvidia-noca.jpg" },
  /* 2026-12-31: Bloodmotion — free open-source HTML-to-video renderer for AI agents */
  { id:"bloodmotion", name:"Bloodmotion", category:"AI Video", price:"Free", tier:"free", rating:4.6,
    desc:"Bloodmotion (#3 on Product Hunt, 30 Dec 2026, 149 points in the evening standings) is a free, Apache-2.0 open-source renderer that turns HTML, CSS, SVG, canvas, WebGL and GSAP animations into MP4, WebM, MOV or GIF video with sound from the command line — with its own HTML and CSS engine, so no Chrome, Puppeteer or GPU is needed. It ships a skill file so Claude Code, Codex or Cursor can write the page, review stills and render the whole film, and after an edit it redraws only the frames that changed. Runs on Linux, macOS on Apple silicon and Windows; commercial use is allowed under the Apache-2.0 licence.",
    earning:"Sell programmatic promo, explainer and social videos to brands and creators — let a coding agent write the animated page, render it free with Bloodmotion, and charge per video or for a monthly batch of variants.",
    url:"https://github.com/bikinmotion/bloodmotion", trending:true, popularity:88,
    img:"images/tools/bloodmotion.jpg" },
  /* 2027-01-01: Unsloth Creative Studio — free local AI image/video/audio app */
  { id:"unsloth-creative-studio", name:"Unsloth Creative Studio", category:"AI Video", price:"Free", tier:"free", rating:4.7,
    desc:"Unsloth Creative Studio (released 30 Dec 2026, trending on Product Hunt 31 Dec 2026) is a free, open-source workspace inside the Unsloth Desktop app (Windows, Mac and Linux, still in beta) that makes images, video with sound, speech, voice copies, music and transcripts with AI models running on your own computer — no subscription and no per-generation charge for local models, and it works offline once models are downloaded. It includes image models like FLUX.3 and Qwen-Image-2.1, video models like MiniMax-H3 and LTX-2.5, circle-to-edit image changes, background removal, song splitting into vocals/drums/bass, and OpenAI-compatible API endpoints. Each model carries its own licence terms, so check the model you download before commercial use; optional cloud models can charge per clip.",
    earning:"Produce faceless YouTube videos, thumbnails, voiceovers and background music locally for free, then sell video packages to creators and local businesses without paying per-generation credits.",
    url:"https://unsloth.ai/creative", trending:true, popularity:90,
    img:"images/tools/unsloth-creative-studio.jpg" },
  /* 2027-01-02: Skope — free design-taste library for AI coding agents */
  { id:"skope", name:"Skope", category:"AI Coding", price:"Free", tier:"free", rating:4.6,
    desc:"Skope (#1 Product of the Day on Product Hunt, 1 Jan 2027, 220 votes) is a free, human-curated library of real design work that AI coding agents can search before they build, so interfaces stop looking generic. It collects websites, app screens, UI interactions, launch videos, posters and icons — every piece human-approved, credited to its maker and linked to the original. Agents connect through a read-only MCP server at skope.fyi/mcp and it works with Claude Code, Codex and Cursor; browsing is free with no account, and no paid pricing has been published.",
    earning:"Sell better-looking AI-built websites and apps to clients — connect Skope to your coding agent so it studies real design references first, then charge premium rates for polished landing pages and dashboards.",
    url:"https://skope.fyi/", trending:true, popularity:88,
    img:"images/tools/skope.jpg" }
];
