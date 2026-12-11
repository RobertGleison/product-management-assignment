# ReadChamp Product Strategy: Review & Improvements

> Review written as an investor or senior PM reading the document before the executive presentation (Dec 14).
> Scope: every section except the Continuous Roadmap, which is still being written. Section 4 lists what the roadmap inherits from the other sections.

## Bottom line

The individual sections are better than most student work. The positioning section in particular has real evidence behind it. The problem is that the sections disagree with each other. An executive audience would find at least five contradictions in the first 10 minutes. Some of them are serious: one section says the product breaks even in Year 3, and another says it can't recover the investment by Year 3. Right now the document reads like 5 separate essays, not one strategy. Fixing that is worth more than any new content you could add.

**Priority order if time is short:** #2/#3 (one financial model) → #4 (problem ↔ persona) → #1 (name) → #6 (differentiator) → #7 (capacity split). Everything else is improvement, not repair.

---

## 1. Critical inconsistencies (fix before Dec 14)

| # | Issue | Where | Why an exec will catch it |
|---|---|---|---|
| **1** | **Three product names:** "Bookmarked", "ReadChamp!" and "ReadChamp" | `problem_statement.md:16`, `product_vision.md:3`, `annual_budget.md:1` vs positioning and market | Credibility drops on the first slide. Pick one and search-and-replace. |
| **2** | **Year 3 target is off by 100×:** 517,500 users vs 5,000 users | `product_strategy.md:7` and `go_no_go_strategy.md:15` vs `market_opportunity.md:83, 167` | market_opportunity calls 5,000 "our updated Product Strategy", but the strategy file says 517,500. |
| **3** | **Opposite financial conclusions:** "profitable in Y3 ($828k vs $520k)" vs "$8k revenue, won't recover investment in 3 years" | `go_no_go_strategy.md:7` vs `market_opportunity.md:175, 198` | The two business cases in the same document contradict each other. This is the biggest red flag. |
| **4** | **The target persona doesn't have the stated problem.** The problem is "habits fade, people read less", but the persona (Inês) reads more than 40 books a year, and positioning explicitly excludes casual readers. The problem statement even lists "casual" readers as affected. | `problem_statement.md:12-13` vs `product positioning.md:11, 22` | This is the most important strategic gap. Avid readers aren't reading less. If you target them, their problem is something else, like clubs losing momentum or the social side being scattered across apps. |
| **5** | **Customer focus changes in every section:** avid readers (positioning) → library members (strategy) → university clubs and BookTok (marketing) → schools and minors (sales/legal) | `product_strategy.md:13`, `annual_budget.md:37-40` | Library members, BookTok creators and school kids are three different go-to-market motions with different legal and compliance needs. |
| **6** | **The differentiator changes too:** "competitive group play" (positioning) vs "spoiler-free group chats + reading timer" (go/no-go conclusion) | `product positioning.md:74` vs `go_no_go_strategy.md:9` | Positioning itself shows that spoiler-safe chat already exists in Fable and StoryGraph. The go/no-go justifies the investment with a feature the document says isn't unique. |
| **7** | **Engineering capacity contradicts the strategy:** 50% chat, 30% timer + gamification, 20% catalogue | `annual_budget.md:27` vs `product positioning.md:60-61` | Positioning says to match competitors on the basics cheaply and put the investment into the competitive group experience. The budget instead puts half the team on real-time chat, which is a commodity (WhatsApp/Discord) and expensive to moderate. |
| **8** | **The catalogue is a strategic pillar,** with the example of a niche Soviet-era book | `product_strategy.md:50` vs `product positioning.md:60` | Positioning says the catalogue should reach parity "at minimal cost". Buy it from Open Library, Google Books or ISBNdb rather than making it 1 of 4 pillars. |
| **9** | **Video in scope despite "what not to pursue: video".** The budget pays for image/video storage, and legal covers user-uploaded video. | `product_strategy.md:39-40` vs `annual_budget.md:19, 40` | It also adds moderation cost and risk for no differentiating value. |
| **10** | **Free tier = 1 group** (go/no-go) vs "limited groups/challenges" (market) | `go_no_go_strategy.md:7`, `market_opportunity.md:113` | Different tiers. Also, limiting groups chokes your own viral loop (see §3.2). |

### Checklist

- [ ] One product name across all sections
- [ ] One financial model (one set of user, revenue and cost numbers) used by strategy, market opportunity and go/no-go
- [ ] Problem statement and persona describe the same reader
- [ ] One customer focus / beachhead across positioning, strategy, market and stakeholders
- [ ] One differentiator across positioning, strategy and go/no-go
- [ ] Engineering capacity split matches the differentiator
- [ ] Catalogue moved from strategic pillar to "parity at minimal cost"
- [ ] Video removed from budget and legal scope (or removed from "what not to pursue")
- [ ] One free/Pro tier definition

---

## 2. Section-by-section review

### 2.1 Problem statement (`problem_statement.md`)

- **No evidence.** An exec document needs at least one external figure (for example, data on declining reading enjoyment or BookTok's effect on sales) and one primary-research figure. With 11 days left you can still run a 5-minute survey with 30–50 readers in your class, a library or a Reddit/Discord book community. "68% of club members say their club fell apart within 6 months" (whatever your real result is) will carry more weight than any paragraph.
- **Reframe it for avid readers.** "Reading is lonely" is weak for someone who reads 40 books a year, because many avid readers *like* reading alone. A stronger framing:
  > *"Readers who want reading to be social have no place built for that. Clubs lose momentum, progress is invisible to friends, and the social layer is spread across 3–4 apps."*

  That keeps "isolation" while matching your persona and your measurements.
- **The opportunity claim is overstated.** "No reading app offers it as group competition" is not fully true. [Beanstack](https://beanstack.com/features/reading-motivation-gamification) runs gamified reading challenges with badges and leaderboards (friend-based, plus class/grade rankings for schools), sold to libraries and schools. That is exactly your planned library channel, and it's missing from your benchmark. Word the claim more carefully ("no consumer app is built around group competition as its core"), and add Beanstack to the benchmark.
- **The problem statement promotes features that positioning says aren't differentiators.** It leads with tracking and spoiler-free discussion. Let the "successful solution" row point to the competitive group experience.

### 2.2 Product vision (`product_vision.md`)

- The tagline is good. The extended version uses the "ReadChamp!" name and promises that "no reading habit fades". Again, that's a problem of casual or lapsed readers. Align it with the final problem framing.
- Add a time horizon ("By 2030, …") so the vision connects to the 3-year strategy.
- The file has no heading (every other section has one). Add `# Product Vision`.

### 2.3 Product positioning (`product positioning.md`), the strongest section

- **Copy-paste leftovers:** a stray "apple" at the end of line 52 and "buttondown" at line 54. Fix these first, they'll show up on slides.
- **Missing competitors:**
  - **Beanstack:** critical, because it shares your library channel.
  - Kindle reading insights/streaks.
  - Literal.
  - Bookmory.
  - **Discord book servers:** the real substitute for club hosts like Marta.
- **The moat argument is thin.** "Positioning conflict for incumbents" won't convince investors: Amazon could add leagues to Goodreads in one quarter. The honest moat is **club-level lock-in**: once a club's history, streaks and rivalries live on ReadChamp, the whole club would have to move. Say that, and add data from your own seeded communities as the switching cost grows.
- **Network effects are local, not global.** At 5k–500k users, the network effect works inside each club, not across the platform. Say it that way: claiming platform-wide network effects at this scale is easy to challenge.
- **"Proven mechanics from Duolingo"** is a strength, not a moat. Anyone can copy those mechanics.
- **"Reading goals in other languages"** (line 74) appears nowhere else. Develop it or remove it. It could actually be a good wedge for a multilingual EU market.
- **"Waitlist"** (line 70): no other section mentions it. If you don't have one, remove it, or create one (a landing page with an email form) and report the number.
- **Goodreads import:** Goodreads stopped issuing new API keys in 2020. Say "Goodreads CSV import" so an evaluator can't challenge feasibility.
- **AI-assisted book registration (cover/ISBN scanning)** is promised here but appears in neither the strategy nor the budget. Add it to the budget (LLM/vision API cost) or remove it.
- **Citing course slides** for strategic claims (like "price isn't a sustainable differentiator") is fine for the PDF, but on slides cite market evidence.
- **Use real competitor scale as context.** For example, The StoryGraph reported passing [4M sign-ups in April 2025](https://en.wikipedia.org/wiki/The_StoryGraph), which shows the demand for Goodreads alternatives is real.

### 2.4 Market opportunity (`market_opportunity.md`)

- **TAM/SAM/SOM are in people, not money.** The brief asks for figures that can be translated into money, and every investor expects that. Add one row: SAM 20M × ~$40 ARPPU × conversion rate = $X M serviceable revenue pool.
- **SAM 10% is a guess.** Your own reference [3] (Eurostat `ilc_scp27`) gives readers by number of books per year. Use the "≥10 books/year" share as the avid-reader filter. That turns an assumption into a sourced figure, which is the single biggest credibility upgrade available in this section.
- **EU-27 isn't a beachhead.** It has 24 languages, and libraries are municipal and national. Your personas have Portuguese names. If the team is based in Portugal, make **Portugal (or Portugal + English-language readers) the Year 1 beachhead**, with EU expansion in Years 2–3. National programmes such as Portugal's *Plano Nacional de Leitura* could be both a partner and a validation channel.
- **SAM must reflect the languages the product supports.** If the MVP is English-only (or Portuguese-only), state it and size SAM accordingly.
- **Library procurement is slow.** Public-sector partnerships have long approval cycles and GDPR concerns about member data. Acknowledge this, or the 1–2 library pilot timeline will be questioned.
- **Delete the 5,000 scenario** or turn it into a "bear case" (see §2.7).
- **Revenue model differs from go/no-go.** Both files must use the same tiers, prices, conversion basis and user numbers.

### 2.5 Product strategy (`product_strategy.md`)

- The goal "517,500 registered accounts" has **false precision** and is a **vanity metric**. Registered accounts include churned users. Lead with a **North Star Metric**, for example *weekly active readers in a group (WARG)*. Your own 20% target gives ~100k WARG in Year 3.
- **Customer focus "people registered at libraries"** doesn't match the avid-reader persona (Inês, 27, BookTok, Duolingo). Either explain that library members are the *channel* to reach avid readers, or align the persona.
- **Missing pillars:**
  - **Growth through hosts:** your stated acquisition engine has no pillar.
  - **Monetization:** the whole go/no-go depends on 4% conversion but no pillar works on it.
- **Some measures are outputs:** "new game formats per quarter" is an output. Use "% of WAU who play a new format within 2 weeks of launch" instead. Similarly, "average number of games created" measures activity. Pair it with retention.
- **Only Year 3 has targets.** Add a small Y1/Y2/Y3 table (users, WARG, D30 retention, conversion) whose numbers match go/no-go exactly.
- **Informal wording:** "(We could measure this using a system of quizz-verified self reports…)" reads like a draft note. Make it a proper measure definition. Also note the typo "quizz".
- **Add the problem of fairness in competition.** Reading is self-reported, so leagues invite cheating. That is an existential risk for a competition-first product, and no section addresses it. It deserves a line in "what not to pursue" (no public global leaderboards on unverified data), or a pillar.
- **No guardrail metrics.** Add at least: toxicity/report rate, and streak-anxiety signals (e.g., churn right after a streak breaks).
- **The "safe community" pillar conflicts with the budget.** Real-time chat plus user-uploaded media is the hardest kind of content to moderate. Consider structured, spoiler-gated threads per chapter instead of open real-time chat, and add "open real-time chat" or "UGC video" to "what not to pursue".

### 2.6 Annual budget and internal stakeholders (`annual_budget.md`)

**Missing costs:**
- App-store fees (15–30%) and EU VAT.
- LLM/API costs for the AI-assisted ISBN scanning and trivia generation you promise.
- Moderation tooling.
- Customer support tooling.

**Missing stakeholders:**
- **Design/UX and Brand.** "Easy to start and understand" is pillar #1, and the core team has no designer.
- **Data Protection Officer.** Reading history can reveal religion, politics or sexuality, so a DPIA (data protection impact assessment) is likely needed under GDPR.
- **Trust & Safety,** as distinct from support.
- **Content/editorial.** Someone has to own trivia quality and copyright, especially for AI-generated trivia.
- **Localization,** if the product goes beyond one language.

**Other issues:**
- **Minors:** "rules for minors" plus schools as a channel conflict with your 16+ TAM. Recommend **16+ at launch** (GDPR's digital-consent age is 13–16 depending on the country, and chat with minors is a major Trust & Safety burden). Push schools to Year 3 or later.
- **Channel mismatch:** marketing targets "university reading clubs", while the strategy targets libraries. Align them.
- **Capacity isn't expressed in time,** although the brief asks for it. Add one line:
  > 4 engineers × ~44 productive weeks × ~75% focus ≈ **130 engineer-weeks a year, about 33 per quarter**.

  You'll need this number for the roadmap.
- **Capacity split** (50% chat / 30% timer + gamification / 20% catalogue): flip it so the competitive game loop gets ~50%. See inconsistency #7.
- **No Year 2–3 cost breakdown:** costs grow only from $394k to $520k while users grow 46× and you run real-time chat plus moderation for 500k people. That will be challenged.
- **$32k GTM for 11,250 users in Year 1** implies ~$2.84 CAC. That's plausible for community-led growth but optimistic. State it as an assumption to validate.

### 2.7 Go / No-go (`go_no_go_strategy.md`)

The arithmetic checks out: 11,250 × 4% × $40 = $18k, 9,850 subscribers break even, and the 3-year deficit is $302k. The modelling assumptions behind it are the problem:

- **Revenue counts end-of-year users as if they paid all year.** Using the average Y3 base:
  > (135k + 517.5k) / 2 × 4% × $40 ≈ **$522k revenue against a $520k cost**: break-even, not $308k profit.
- **$40 is gross.** After EU VAT (~21%) and a 15% store fee:
  > $39.99 / 1.21 ≈ $33 → −15% store fee ≈ **~$28 net per paying user**.

  With that, Year 3 is a loss.
- **4% of *registered* users is aggressive.** Duolingo, the best-in-class gamified freemium app, converts [~9% of monthly active users](https://www.sec.gov/Archives/edgar/data/1562088/000162828025049514/q3fy25duolingo9-30x25share.htm), and registered users are far more than MAU. Base the rate on MAU and use 2–3%.
- **"26,550 cumulative paid users"** adds up year-end figures across years, which double counts. Delete it.
- **No unit economics:** no CAC, churn or LTV, and no LTV/CAC ratio. An investor asks for these first. Even a rough estimate helps: $32k GTM / 11,250 users ≈ $2.84 CAC; target LTV/CAC ≥ 3.
- **"Recovers the deficit in Year 4"** is asserted without a Year 4 projection. Show it or soften it.
- **No scenarios:** show bear/base/bull. That also resolves inconsistency #2: the 5,000-user case can be the floor and 517.5k the bull case.

  | Scenario | Y3 registered | Conversion basis | Net ARPPU | Use |
  |---|---|---|---|---|
  | Bear | ~5,000 | 2% of MAU | ~$28 | Validation floor: what we learn if growth stalls |
  | Base | to be defined by the group | 3% of MAU | ~$28 | Plan of record |
  | Bull | ~517,500 | 4% of MAU | ~$28 | Upside if host-led growth works |

- **The funding gate is a good idea. Make it sharper:**
  - **When:** end of Q2.
  - **Gate metrics:** D30 retention ≥ 20% and ≥ 30% of users in a group (you already have these), plus a **willingness-to-pay test** (for example a fake-door test or a pre-sale of the annual plan), because the whole business case rests on conversion.
  - **Pivot options:** name them, e.g. a B2B library licence (§3.4) or host-paid clubs.
- **"Low starting cost"** is the wrong word for $394k against $18k revenue. Say "capped downside: maximum exposure ~$200k before the gate."
- **Conclusion** cites "spoiler-free group chats + reading timer" as the differentiator. Replace it with the competitive group experience (inconsistency #6).

---

## 3. Investor-level strategic suggestions

### 3.1 Competition vs. intrinsic motivation is the question a sharp evaluator will ask

Research on the overjustification effect shows that extrinsic rewards can crowd out intrinsic motivation, and avid readers are intrinsically motivated. Points per book also push people toward short books and skimming. Prepare a defence:
- **Cooperative competition:** clubs vs clubs and team goals, rather than individual rankings.
- **Reward consistency, not volume:** minutes or days read rather than books or pages. Your reading timer supports this.
- **Opt-in leagues.**

### 3.2 Don't put the social loop behind the paywall

A free tier limited to 1 group throttles network growth. Charge for personal value (stats, cosmetics, custom challenges) and keep joining and creating groups free.

### 3.3 Drop paid XP multipliers and streak protection

In a competition among friends, buying XP is pay-to-win, and it undermines the fairness your differentiator depends on. Keep cosmetics. Streak repair can be earned.

### 3.4 Treat libraries as customers, not only as a distribution channel

Beanstack shows that libraries pay for reading gamification. A B2B2C licence (a library pays → its members get Pro) gives earlier, more predictable revenue and matches the strategy's "library members" focus. Present it as the Year 2 pivot/expansion option in the go/no-go.

### 3.5 Make hosts the growth engine

Each host brings ~10 readers, so track **host activation** (host creates a club and ≥5 members join within 7 days) as a leading metric. A small host programme (badges, early features) costs almost nothing.

### 3.6 Build a clear chain from problem → North Star → pillars → roadmap → gate

Executives look for one causal line through the whole document. Right now each section has its own metric vocabulary. Agree on one shared metric glossary (registered users, WAU, WARG, D30 retention, conversion basis, net ARPPU) and use it everywhere.

### 3.7 Prepare backup slides for Q&A

- "Why won't Goodreads/Amazon copy this?"
- "How do you stop cheating?"
- "What if competition demotivates readers?"
- "CAC and LTV?"
- "Why the EU and not one country?"
- "GDPR and reading data?"
- "Why not just a Discord bot?"

---

## 4. What this means for the Continuous Roadmap

The roadmap inherits these decisions, so the group needs to settle them first:

- **Which numbers are canonical** (Year 1 = 11,250 users?) and which **differentiator** you're building toward.
- **The Q2 funding gate from go/no-go is the natural Now/Next boundary.** "Later" (Q4+) initiatives can be explicitly conditional on passing it. That ties the roadmap directly to the business case.
- **Phased initiative:** the brief requires at least one. Candidates that come straight from the strategy table:
  - "Library pilot (1–2 libraries, Q1) → library roll-out (Q2–Q3)"
  - "2–3 game formats → host-created formats"
- **Capacity:** ~33 engineer-weeks per quarter. Show that the plan fits.
- **Initiatives missing from every section:**
  - Reading verification/anti-cheat.
  - The willingness-to-pay experiment.
  - Host activation.

---

## 5. Polish checklist

- [ ] Product name: pick one and use it everywhere.
- [ ] Copy-paste leftovers: remove "apple" (`product positioning.md:52`) and "buttondown" (`product positioning.md:54`).
- [ ] Heading levels: they're inconsistent (`#`, `##`, `###`). The go/no-go file starts at "### 3."
- [ ] File name: rename `product positioning.md` so it has no space.
- [ ] Spelling: choose British or American (catalogue/catalog, monetisation/monetization) and apply it throughout.
- [ ] Typo: "quizz" → "quiz" (`product_strategy.md:9`).
- [ ] Currency: use $ throughout, or € with one stated exchange rate.
- [ ] References: the strategy, budget and go/no-go files have none.
- [ ] Deliverables to confirm: the MVP and its AI prompt aren't in the repo. Make sure someone owns them.

---

## Sources

- [Beanstack: reading motivation and gamification](https://beanstack.com/features/reading-motivation-gamification)
- [Beanstack: reading challenges](https://www.beanstack.com/challenges)
- [Duolingo Q3 FY2025 shareholder letter (SEC 8-K)](https://www.sec.gov/Archives/edgar/data/1562088/000162828025049514/q3fy25duolingo9-30x25share.htm)
- [The StoryGraph on Wikipedia (about 4M sign-ups by April 2025)](https://en.wikipedia.org/wiki/The_StoryGraph)

---

## 6. Decisions the Continuous Roadmap takes (update the other sections to match)

Moved here from the roadmap, because it is a to-do list for the group, not content for the teacher.

1. **Name:** ReadChamp everywhere.
2. **Numbers:** the go/no-go figures are the plan of record (11,250 → 135,000 → 517,500 users). The 5,000-user SOM in market opportunity becomes the **bear case**, following the teacher's feedback that 5k is too low.
3. **Differentiator:** competitive group play (challenge clubs, leagues, trivia, club seasons), not "spoiler-free chat + timer". The go/no-go conclusion should say this.
4. **Launch market:** Portugal first (PT + EN), with EU expansion prepared in Q4 for Year 2. The market section should present EU-27 as the 3-year market and Portugal as the beachhead.
5. **Free tier:** joining and creating clubs stays free. Pro charges for personal value. No paid XP multipliers or paid streak protection.
6. **Chat:** real-time chat stays. Challenge clubs have ordinary club chat, and book clubs have chat that is spoiler-safe by chapter. Video is out of scope, so drop "image/video storage" from the budget and user video from the legal scope.
7. **Capacity split:** the roadmap's capacity table (45% engagement loop) replaces the 50/30/20 split in the annual budget.
8. **Libraries:** a channel in Year 1 and a customer from Q4 (E3). This reconciles "library members" in the strategy with the avid-reader persona.
9. **Missing stakeholders** the roadmap relies on: Design/UX, a Data Protection Officer, Trust and Safety. Add them to the stakeholders table.
10. **Strategy pillars:** add "Growth through partners, community and ads" and "Monetisation". Demote the catalogue to "parity at minimal cost".
11. **Go-to-market budget split ($32k):** ~$16k paid ads, ~$10k partnerships and host programme, ~$6k events. The annual budget should show the same split.
