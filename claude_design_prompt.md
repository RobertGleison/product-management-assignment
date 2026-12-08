# Claude Design prompt: BookChamp mobile app

Copy everything below the line into Claude Design.

---

Design a high-fidelity **mobile app prototype (iOS, 390×844)** for **BookChamp**, a social reading game. Make it clickable: every nav tab and the main buttons lead to their screens.

## What the product is

BookChamp turns reading into a game you play with friends. Its job is **competitive social reading**: group challenges, leaderboards, live trivia and streaks. Tracking, the catalogue and discussion are there only to support that game loop.

- **Vision:** "Turn reading into a shared adventure people play together, so no reader reads alone and no reading habit fades."
- **Competitors:** Goodreads, StoryGraph and Fable. They try to do everything at once (tracking, reviews, clubs, stores, TV), so their screens are crowded and good features get buried. BookChamp wins by being **simpler**: open the app, log your reading, and see straight away how you compare with your friends.
- **Primary persona: Inês, 27.** Reads 40+ books a year, uses Duolingo and Strava every day, and finds Goodreads "feels like a spreadsheet".
- **Secondary persona: Marta, 34.** Hosts a 10-person book club and is tired of spoilers and juggling several chat apps.

## The #1 design rule: calm and clean

- **One clear job per screen.** At most one main card above the fold. No dashboards packed with widgets.
- Prefer **more nav tabs and more screens** over more content per screen. Push secondary things into sub-screens, segmented controls or bottom sheets.
- Lots of white space, large type and few colours. Gamification should feel **warm and rewarding, not like a noisy arcade**.
- Show progress (minutes, pages, books) with simple rings, bars and numbers. No dense charts.
- A single primary action is always obvious: **"Start reading"** (a timer that logs minutes).

## Visual direction

- Palette: a warm off-white background, deep ink text, one confident accent (for example a warm orange or emerald) for progress and CTAs, and a soft secondary colour for the pet and celebrations. Include a dark mode variant of the Home screen.
- Type: a characterful serif for headings (it should feel bookish) and a clean sans for UI.
- Book covers are the main imagery. Use rounded cards, soft shadows and friendly icons.
- Design a small, cute **reading pet** mascot (an original character, for example a little owl or a book-creature). It should have moods: happy, sleepy and sad.

## Navigation (bottom tab bar, 5 tabs)

1. **Home**: the pet and today's reading
2. **Library**: my books
3. **Compete**: challenge groups and trivia
4. **Clubs**: book clubs
5. **Languages**: my foreign-language reading goals

**Profile** (me, my stats, friends and goals) is not a tab. It opens from **my avatar in the top-left corner** of every tab, which keeps the tab bar at 5 items.

A **search icon** sits in the top bar of every tab. It opens a full-screen search with two segments, **Books** and **Readers**.

## Screens to design

### 1. Home
- The **pet** at the top, centred, with its mood driven by today's reading (it is happy once the daily goal is met, Duolingo style).
- The **streak** count (🔥 12 days) and today's progress ring towards the daily goal (for example 18/30 min).
- A big **"Start reading"** button that opens the reading timer.
- At most **one** contextual card underneath, for example "You're #2 in *Summer Sprint*, 14 min behind Ana" or "Trivia from João is waiting".
- Nothing else.

### 2. Reading timer (full screen, opened from Start reading)
- Book cover, a large timer, pause/stop, and "current page" input when stopping.
- **Background timer:** the timer keeps counting when the user leaves the app or locks the phone. A minimise button (chevron down) sends it to the background.
  - **Inside the app:** a slim "now reading" pill sits above the tab bar on every screen, showing the cover, elapsed time and pause. Tapping it reopens the timer.
  - **On the phone:** design a lock-screen live notification (iOS Live Activity / Dynamic Island style). It shows the book cover, the running time, today's goal progress, and **Pause** and **Stop** buttons.
  - Stopping from the notification opens the app on the "current page" and celebration step.
- On finish: a small celebration with the pet, minutes added to the streak, and goal progress. When finishing a book unlocks a badge, show a **badge-unlocked moment**: the badge appears with a gentle animation and the pet cheers, for example "🏅 Romance Champion: you read 5 romance books!". It has a Share button.

### 3. Streak and stats (opened by tapping the streak)
- A **monthly calendar** with the days you read highlighted (intensity shows minutes read) and the current and best streak.
- Simple stats: minutes this week/month, pages, books finished, average per day. Use a toggle between Week, Month and Year.

### 4. Personal goals (under Profile, also reachable from Home)
- A list of active goals with progress bars, for example "Read 5 books per month · 3/5", "Read 30 min per day", "1,000 min per year · 640/1,000".
- A "New goal" bottom sheet: choose a metric (books, minutes, pages), a period (day, week, month, year) and a target.
- Language goals live in their own tab (see Languages below).

### 5. Library
- Segments: **Reading · Want to read · Read**.
- A book card shows the cover, title, author and a progress bar.
- **Book detail screen:** progress, my rating and review, my notes/comments (with page numbers), friends' reviews, and a "Start reading" CTA.

### 6. Compete tab
Two segments: **Groups · Trivia**.

- **Challenge groups list:** each group shows its name, my rank and the days left.
- **Group detail:**
  - A **leaderboard** of members ranked since the group was created, with a metric switch: **Minutes · Pages · Books**.
  - The top 3 get a podium treatment; the rest are a clean list with my row highlighted.
  - A **Chat** tab inside the group for real-time chat.
  - Create a group: name, metric, duration, and an invite by link or QR code.
- **Trivia:**
  - Start a live trivia round with a group of friends about a book.
  - Screens: lobby (who's joined), the question with 4 answers and a countdown, and the results ranking.

### 7. Clubs tab
- **Club list,** then **club detail** with the current round's book and everyone's progress.
- **Rounds and voting:** each round, members submit one book. Then a voting screen (book covers, tap to vote, a vote count reveal), and a winner announcement: "This round's book is ___".
- **Spoiler-safe chat:** the chat is split **by chapter**. You can open the chat for chapter N only when you've reached chapter N. Show unlocked chapters as open and later ones locked (🔒 "Reach chapter 7 to unlock"). This is a key differentiator, so make it feel safe and clear.

### 8. Languages tab
- These are **personal** goals for reading in a foreign language, not competitions.
- **Top:** the languages I'm reading in, each shown as a flag chip (🇬🇧 English, 🇫🇷 French, 🇪🇸 Spanish) with books and minutes read in that language.
- **Language goals:** cards such as "Read 2 books in English this quarter · 1/2" or "300 min in French this month", each with a progress bar.
- **"New language goal" sheet:** choose a language, then a metric (books, minutes or pages), a period and a target.
- **Discover:** suggested books in that language, sorted by level (Beginner, Intermediate, Advanced).
- **Language badges:** the badges earned, and the next one to unlock.

### 9. Profile (opened from the avatar)
- My avatar, level, streak, books read this year, and a link to Goals and Stats.
- **Badges:** a compact row on the profile showing the latest 3–4 badges, with "See all", which opens a **badge collection** screen.
  - Readers unlock badges by reading. Genre badges are one kind, for example **"Romance Champion: you read 5 romance books!"**, "Mystery Detective", "Fantasy Explorer" and "Sci-Fi Voyager".
  - Badges can have tiers (bronze 5 books, silver 15, gold 30).
  - Unlocked badges are in colour. Locked badges are greyed out with a progress hint, for example "3/5 thriller books".
  - Tapping a badge opens a detail view: the name, what it was earned for, the date, and the books that counted.
- **Friends list:** tap a friend to open their profile.
- **Friend profile:** their stats (streak, minutes, books this year), their badges, the books they've read (a cover grid), and their reviews. Actions: "Challenge" and "Read together".

### 10. Search
- Full screen, with a segmented control for **Books / Readers**.
- Books: cover results, then the book detail.
- Readers: avatar + name + "Add friend".

## Deliverables

- All the screens above, linked into a clickable flow.
- The core flow, presented first: **Home → Start reading → finish celebration → pet becomes happy → leaderboard updates**.
- A small component sheet: tab bar, "now reading" mini pill, lock-screen timer notification, book card, leaderboard row, progress ring, chat bubble, locked-chapter row, goal card (with a language flag variant), badge (unlocked, locked and tiered states), pet moods.
- Use realistic sample content with Portuguese reader names (Inês, Marta, João, Ana, Tiago) and real-looking book titles and covers.

## Avoid

- Feeds full of posts, ads, banners or several carousels on one screen.
- More than one primary button per screen.
- Copying the look or brand of Goodreads, Fable or Duolingo. Take the *mechanics* as inspiration, but make the visual identity original.
