# WhaleBet lobby v119

## New in v119 (dividers, language list, hovers, game fullscreen, header, paddings, leaderboard places, category grid)
- **One divider colour.** Header, sidebar edge, chat edge, chat header and chat footer all use `--wb-line` (`rgba(157,175,208,.14)`, rgb 36 41 53 on the dark surface). The sidebar and chat-footer lines were not rendering before (the sidebar had `border:0!important` in `polish.css`); they now do.
- **Language list.** 176 px wide (about half the chat panel), left edge under the button. Still solid, still above the scroll shadow.
- **Hovers.** Quick and soft, identical in and out: 160 ms for links, buttons, tabs and rows, 240 ms for cards and tiles, easing `cubic-bezier(.4,0,.2,1)`. Tokens `--wb-t`, `--wb-t-card`, `--wb-ease`. Only visual properties transition (colour, background, border, shadow, opacity, translate, scale, rotate, filter), never size or layout. Switched off under `prefers-reduced-motion`.
- **Tips.** The remaining "Tip sent" notification call is removed.
- **Game page fullscreen.** On phones (<= 820 px) pressing Play or Demo starts the game immersive: only the game (no header, bar, bottom nav and no on-screen arrow). The device Back button, or leaving native fullscreen shows the normal layout: header, game, control bar (back, Demo/Real-mode switch, favourite, fullscreen toggle; Deposit is the header Wallet button) and bottom nav. A history entry is pushed on entry so the device Back leaves fullscreen, not the page. On desktop the game is NOT fullscreen after Play; it starts only when the user presses the toggle (native fullscreen where allowed; the bar stays at the bottom). Implemented in `gameFs()` in `v116.js` with the class `html.wb-gfs`.
- **Phone overflow fix.** The game-page control bar was wider than 360 px screens and pushed the whole page sideways (header cut off on the right); it now fits. No horizontal scroll at 320-430 px on any page.
- **Rewards moved to Promotions; profile drawer.** The five recurring rewards (Weekly cashback, Daily reload, Level reward, Weekly bonus, Monthly bonus) with Claim buttons and live countdowns now sit at the top of the Promotions page (a row of five tiles on desktop, two columns on phones). The gift icon is removed from the header. Clicking the avatar opens the right-hand drawer the gift icon used to open (a bottom sheet on phones): member card, then My account, Transactions, VIP Club, Promotions, Weekly Leaderboard, Limits & breaks, Help & support, Log out. The old profile popover is no longer opened. Code: `openRewards()` (now the profile drawer), `promoRewards()` and `rewardsBlock()` in `lobby-ui.js`.
- **Reward info.** Each reward tile has an info icon that opens a terms dialog (text per reward from `terms` in `window.WB_REWARDS`; the preview text is placeholder).
- **Collapsed navbar.** When the sidebar is collapsed the header column shrinks to the rail width and the Casino / Sports switch becomes two stacked icon tiles at the top of the rail (`.wb-rail-modes`).
- **Wallet capsule.** 4 px padding and 4 px gap. Wallet window: the title and the tabs share the same 12 px inner indent.
- **Game cards.** No hover menu any more: no Play / Demo / Favorite buttons, no overlay or plate. Hover only lifts the card 5 px; clicking opens the game page, which has Play now, Try demo and the Favorite star. Category, lobby and "More like this" cards are now the same size (the category cards had a 6 px inset). `pageshow` blurs a focused card so nothing stays in its hover state after going back.
- **Promotions rewards.** Each reward tile has a tinted background and a wider landscape layout (3 + 2 tiles when the area is >= 720 px wide: icon, title, info icon, action button).
- **Game bar.** The Theater mode button is removed (it did nothing visible). **Gradients.** Subtle blue/violet gradient accents on the page background and on content cards; the five reward tiles on Promotions have slowly drifting coloured light (transform-only animation, off with reduced motion). Phone menu items have a 4 px gap.
- **Phone bottom menu.** 8 px equal padding, six equal items 48 high, 24 px icons, one label baseline; only the single item is highlighted.
- **Minimised pop-out chip** now sits flush with the bottom edge of the screen (it floated 2-3 px above it).
- **Bet activity (simpler).** Gamdom-style: one pill group of tabs (My Bets, Live Bets, High Rollers, Lucky Wins; Race Bets removed), a live "Total Bets" counter on the right, plain rows with no photo and no rank label (just the rank emblem and name), muted multiplier, green payout on a win.
- **Scroll fades and separators.** The soft dark fade at the edge of scrolling panes is back (wallet and chat, 24 px). Header, navbar and chat separators are now one identical colour (the header had a second inset line that doubled its brightness).
- **No box-shadows.** All outer soft shadows are removed (generated override `noshadow.css`, built by `genshadow.py`); rings, hairlines and inset lines stay; scroll-edge fades are kept (gradients, not shadows).
- **Game page.** Demo / Real mode is a switch (Demo [toggle] Real mode). The back arrow goes back to the page the player came from (history; lobby if opened directly). Tapping the game on a phone while not fullscreen enters fullscreen.
- **Pop-out games (desktop).** New Pop out icon in the game bar: goes to the lobby and the game keeps running in a floating draggable 400 px window. Up to 4 windows; they follow the player across pages (`sessionStorage` `wb.pop.v1`, >= 821 px). Windows have favourite, a fullscreen icon that reopens the game page, minimise (docks as a 260 px chip at the bottom edge; click it to restore) and close. `POP` module in `v116.js`.
- **Scrollbars.** Thin (6 px), dark, barely visible, no arrow buttons, everywhere; scrolling panes keep equal padding on both sides (`--wb-sbw`).
- **Game card hover.** In game grids and "More like this" the hover overlay now matches the cover exactly (the extra dark plate is gone) and the player count sits 8 px below the card. The hover shadow no longer spills past the card gap.
- **Card hover fix.** A mouse click on the favourite button blurs it, so the card no longer stays in its hover state after the pointer leaves (keyboard focus is kept).
- **Navbar column.** The Casino / Sports switch sits in the 240 px navbar column at the top (hamburger + switch, 12 px padding), exactly as wide as the sidebar, and one continuous 1 px divider runs from the top of the page down between that column and the content (>= 1100 px). The logo starts in the content area.
- **Favourite button (game page).** When a game is a favourite the button shows a filled yellow star on a soft yellow tint (14 %), not a solid yellow disc. The Theater mode button was removed in v119 (it only capped the window height and changed nothing visible).
- **Profile next to the wallet** (>= 761 px). The profile button now sits directly after the balance/Wallet capsule: same dark capsule, 8 px radius, 44 px, avatar 36 px with the progress ring. Search, gifts and the bell stay on the right.
- **Equal paddings.** Wallet (Deposit / Withdraw / Vault) header and body, search dialog, notifications list, podium cards, FAQ answers and the sportsbook empty frame use the same value on all four sides (16 or 24 px). Dropdown menus: 8 px padding, 4 px between options, 10 px inside each option (footer language list, wallet coin and network lists).
- **Currency icons.** Fiat flags and the Bonus Balance star are drawn like the coins: a 20 px glyph centred in a round 28 px tile.
- **Leaderboard paid places.** Only the first `paidPlaces` ranks receive a prize (default 100, per period via `paidPlaces` in `config/leaderboard.json`, also returned by `/api/leaderboard`). The page shows "Prize places: Top N", lists only those ranks, shows "-" for a player outside them and a note under the list.
- **Category cards = lobby cards.** Slots, Live Games, Fast Games and the other category pages use the same column count and gap as the lobby shelves at every width (6 / 5 / 4.25 / 3.28 / 2.85 columns), so a card has the same width everywhere. Rows are 16 px apart.

## Carried over from v118 (header, chat and language list restyle)
- **Header.** Flat solid bar, no border. The Casino / Sports switch is a dark pill with a solid accent active side. Wallet balance and the Wallet button sit in one dark capsule. Search, gifts and bell are quiet grey line icons (white with a soft hover on hover). A thin 1x24 px divider separates them from the profile; the profile keeps its progress ring.
- **Chat header and language list.** The language button shows flag + name + a chevron that turns up while the list is open. The list is a solid surface (no transparency, no border), 8 px padding, 36 px rows with 22x15 flags, soft row hover and a slightly lighter selected row, an inner top highlight plus one drop shadow, and a 160 ms fade-in. It scrolls when long and sits above the scroll fades.
- **Chat composer.** One 52 px field: text, emoji button (36 px) and a solid accent send button (40 px, dimmed while empty). A focus ring shows when typing. Under it: Rules on the left and a live character counter (`0 / 280`) on the right.
- **Region dividers.** 1 px hairlines (`--wb-line`, `rgba(157,175,208,.14)`) separate the sidebar, the header, the content and the chat: under the header (full width), on the sidebar's right edge, on the chat's left edge, under the chat header and above the chat footer.
- **Language list and the chat scroll shadow.** The shadow is no longer switched off while the list is open. The chat panel stopped isolating its layers, so the list sits above the shadow and stays solid. Measured: the list interior is pixel-identical with the shadow on or off.
- **Notifications.** No chat-reply notifications (the call is removed from the app bundle) and the old second list inside the panel is hidden, so there is one list. The panel is 580 px wide (max viewport - 32) with larger text: 48 px icon, title 16, text 15, time 13, chips 13.

## Carried over from v117 (leaderboard cash, motion, emoji picker)
- **Leaderboard rewards are cash (USD), not points.** Prize pool, podium and table show `$10,000`, `$4,000` and so on. The monthly sample pool is `$50,000`. `WB_LEADERBOARD` prizes are USD amounts.
- **Leaderboard motion (same language as the VIP page).** The prize card has the VIP water swell, the pool amount counts up, the header, podium cards and rows rise in one after another, first place has a soft breathing glow. All of it stops with "reduce motion". The "How it works" block is removed.
- **Chat language list.** The chat has scroll fades (a dark gradient over the top and bottom of the message list once it can scroll). They were painted over the list area and showed through it. They are now switched off while the list is open and the list sits above them with a solid surface. Measured: the list region is pixel-identical with and without the fades.
- **Emoji picker redone.** Search bar on top, a row of category icons (Recent, Smileys, People, Animals, Food, Activities, Travel, Objects, Symbols, Flags), then one scrolling list with a sticky section title. Tapping an icon scrolls to the section and the active icon follows the scroll. Emoji are the system emoji (not images).


## Carried over from v116 (radii, spacing, card hover, dock, emoji, leaderboard)
- **Smaller border radii.** One scale for every stylesheet: 4 → 3, 6 → 4, 8 → 6, 10 → 6, 12 → 8, 16 → 10 px (circles stay circles). The radius variables (`--control-radius`, `--panel-radius`, `--r1/--r2/--r3`, `--deck-*`) follow the same scale.
- **Proportional spacing.** Menu rows, sub-menu rows and the accent group in the side menu now have a 4 px gap (active and hover rows no longer touch); wallet list rows too. Spacing scale used everywhere: 4 / 8 / 12 / 16 / 24 / 32.
- **Game card hover.** Nothing slides up any more: the dark plate only fades in, Play and Demo stay in place. The favourite button is 28 px, a dark disc with an outline star; saved shows a gold filled star on the same disc.
- **Live Wins** is a small tab (green dot, 12 px text) above the row of wins.
- **Chat and Support buttons.** 40 px, 8 px radius, solid colours (no transparency), no hover bounce. **Support opens a support messenger** (header, greeting, quick questions, message box; full screen on phones). If a real Intercom is on the page (`window.Intercom`) the button calls `Intercom('show')` instead. The key S does the same. The old help panel is no longer reachable from the dock.
- **Footer.** Support column now has Help center, Email support and Report a problem (Help center goes to the Common questions block on the Support page).
- **Chat emoji.** The picker uses standard system emoji only: 1,588 emoji in 9 groups (Smileys, People, Animals, Food, Travel, Activities, Objects, Symbols, Flags), recents, and a search box. Data file: `assets/emoji-data.*.js`.
- **Leaderboard** (`king-of-the-hill.html`). New layout: prize pool with a live countdown, a Weekly / Monthly switch, a podium for places 1 to 3, your own row pinned above the table, then rows with gold, silver and bronze tints for the first three. Real data: set `window.WB_LEADERBOARD = { weekly: { pool, youIndex, rows: [{ name, score, prize }] }, monthly: { ... } }` and dispatch `wb:leaderboard`. Weekly ends Monday 00:00 UTC, monthly on the 1st 00:00 UTC.


## Carried over from v115 (overlap fixes)
- **Chat language list.** Opening it no longer dims the chat messages behind it (that dimming was the "shadow" over the area under the list). Measured: no pixel outside the list changes when it opens.
- **Rewards panel header.** The sticky header sat 16 px below the top, so content showed above it and was cut through. The header is now at the very top, solid, with a short fade under it; content scrolls under it cleanly.
- **Wallet coin list.** Group headings that stay on top while you scroll have a solid surface (they were 90 % see-through).
- Rule for every panel: a header that stays on top is solid, sits flush with the top edge, and has a fade below it.

## Carried over from v114 (promotions, rewards, icons, chat)
- **Every promotion shows a status, and the buttons follow the type.** States: Available, Active, Completed, Expired (tag on every card, in every tab, including the Audi draw and VIP Club). Deposit offers: Deposit + Details when available, Play + Details when active. Draw: Get tickets. VIP Club: See ranks (guest) or View progress (member, always Active). Completed and expired cards have no buttons. The menu counter and the Available tab count the same thing (members 2, guests 4). The rule is written in pages.js (`KINDS`, `pstate`, `offerActions`) and in the spec.
- **Rewards panel.** Every reward shows its amount when it can be claimed (Claim $1.00 and so on). While it cannot be claimed (already claimed, or not open yet) the button shows a clock and a live countdown (hh:mm:ss, days first when over a day) instead of an amount; at zero it turns into Claim by itself. Daily resets at 00:00 UTC, weekly on Monday 00:00 UTC, monthly on the 1st.
- **Chat language list.** No big shadow any more (it darkened the content behind it); a solid surface with a full 1 px border.
- **New navigation icons.** A drawn nautical set for the side menu, the phone bottom bar and the lobby category chips: lighthouse, spyglass, diamond, money bag, lifebuoy, slot machine, rocket, prize wheel and more. Swapped at runtime by label, so no markup changes.

## Carried over from v113 (hosted sportsbook, sportsbook navigation)
- **The sportsbook is hosted, not designed by us.** The menu keeps Sportsbook, Live sports, Esports, Schedule and Results, but the pages no longer show our own sample lobby. Each page is a frame that fills the content area. Set `window.WB_SPORTSBOOK = { url: 'https://provider/embed?view={view}' }` before the page scripts run (`{view}` is `all`, `live`, `schedule`, `results` or `cyber`) and the provider loads in the frame. Without a url the page shows a one-line note. The sample sportsbook is still in the code and runs only when `window.WB_SIM_SPORTSBOOK = true`.
- **Sample sportsbook navigation (kept for reference, off by default):** search icon instead of an always-open field; a sticky row on phone and tablet (Lobby, Live, Upcoming, Results, My bets, then the sports strip); My bets as a page of its own with Active bets and Bets history; rail sections that fold and remember their state.

## Carried over from v112 (sportsbook structure, rewards panel, wallet)
- **Sports menu on every screen.** A "Sports menu" button sits next to the title. On wide screens it collapses and expands the left rail (the choice is remembered). On tablet and phone it opens the same menu as a drawer from the left with a dark scrim: views, all sports with counts, and top leagues. Choosing an item closes it; Esc or the close button also closes it.
- **Bet slip without balance.** The slip panel and the phone slip bar no longer show a balance. The bar shows "Bet slip", the number of picks and the total odds; it is a neutral bar when empty and the accent colour when it has picks. On phones the bar and the sheet use the full width.
- **Cleaner structure.** Two surface levels only: the page and the cards. Sport headings are plain text rows, league cards hold their matches separated by thin lines (no boxes inside boxes). Title row: menu button, title, search. The view tabs show only when the rail is hidden.
- **Rewards panel (gift icon).** Recurring rewards are now claimed here: Weekly cashback, Daily reload, Level reward, Weekly bonus, Monthly bonus, each with its state (Claim, Claimed, locked with the level or the time left). One-off offers stay on the Promotions page; the cashback offer card, the Cashback tab and the recurring past entries were removed there (the menu counter follows: 3 signed in, 4 guest). Real data: `window.WB_REWARDS`, then dispatch `wb:rewards`.
- **Wallet.** Scrolled content fades out under the header instead of being cut by a hard line.

## Carried over from v111 (sportsbook layout)
- **New layout idea for the sportsbook** (taken from a market leader, redrawn in our design). From 1280 px of sportsbook width there is a **left rail**: Lobby, Live, Upcoming, Results (with counts), My bets, and Top leagues (click to filter). Under the sport strip comes **Featured** (the next kick-offs as cards with 1 / X / 2, scroll or swipe), then **Live now** and **Upcoming**. Inside a section matches are grouped by **sport** (fold with the arrow) and then by **league**. Live rows have a LIVE badge and the clock.
- On tablet and phone there is no rail: the view tabs stay, Featured is a swipe row, and the slip is the bottom sheet as before.
- Betting logic, odds, slip and settlement are unchanged.

## Carried over from v110
- **Wallet balance is one slim row.** The big "Wallet balance / 8 coins" box in the left rail is gone. Every tab (Deposit, Withdraw, Vault) starts with "Your Balance" and the real balance of the coin you picked ("0.00 USDT"); Cash shows the dollar total. A small "≈ fiat" line appears only when fiat equivalent is on. Same on phone and desktop. The word "coins" is not used anywhere. The Vault card shows the chosen coin's vault amount.
- **Game page.** Play now and Try demo are the same size. Favourite and Full screen are round icon buttons; a saved favourite is a solid gold star. Full screen fills the screen and the control bar is no longer cut off.
- **Game cards.** The dark hover plate is 6 px around the cover on every side and no longer wraps the "playing" line. A saved favourite is a solid gold star.
- **Bets list (Account > Transactions > Bets).** One table like a sportsbook history: Game, Time, Bet, Multiplier, Payout, Details; filters All, Originals, Casino, Sports; numbered pages; a details window with bet id, date, amounts and Play; the Fairness block shows for Originals only (not slots, live casino or sportsbook). The Wins tab is removed (a win is the payout and a green multiplier). In All, bets show as one row with the net result.
- **Past bonuses** are the same cards as every other promotion. Two outcomes only: Completed and Expired (Unclaimed and Inactive are gone). VIP Club and the Audi draw no longer carry an "Available" tag.
- **Promotions counter.** The number in the menu and the number on the Available tab come from the same count (4 signed in, 5 for a guest). It was a fixed "3".

## Carried over from v109 (phone lobby)
- **Banner on top.** On phones (up to 700 px wide) the order is now: header, banner, search, categories, games.
- **Categories scroll by hand.** The arrow buttons next to the categories are gone on phone widths, including a desktop browser resized to phone width (they used to wrap onto their own row there). The row snaps to the chips as you swipe.
- **Game card hover.** Favorite is a round star button in the top right corner of the card. Play and Demo are the same size (full width, 40 px).

## Carried over from v108 (phone lobby fixes)
- **One phone layout at every height.** Before, the phone layout changed with the viewport height. In an in-app browser the toolbars collapse while you scroll, the height grows, and the banner jumped taller and the small tiles and the bet strip appeared. Now every phone (up to 700 px wide) shows the same compact layout: a 116 px banner, then the games. The small tiles and the bet strip are not shown on phones.
- **Category row uses the full width.** The row was cut about 110 px before the right edge, leaving an empty gap, because a column was reserved for scroll buttons that are not shown on phones. It now runs to the screen edge and scrolls.
- The "Powered by Netlify" badge in the test screenshots is added by Netlify's free plan, not by the site.

## Carried over from v107 (sign-in banner, banners from the admin panel)
- **Sign-in / sign-up dialog has a promo banner on the left** (920 wide on desktop with a 400 banner column; 864 wide with a 300 column on tablet; hidden on phones, where the dialog stays full screen). It shows on log in, sign up and forgot password. The artwork in this build is a preview taken from your screenshot; replace it with the final file (800 x 1280 or larger, see the spec).
- **Banners are meant to come from the backend.** The page reads `window.WB_BANNERS` (the Next.js server injects it) and the sign-in banner image follows it. The Next.js project has the admin API: `/api/banners`, `/api/admin/banners` (list, create, edit, delete, reorder), schedule, audience and region rules, validation and tests. Home and Promotions banners still use their built-in art in the static build; the spec describes the switch.

## Carried over from v106 (balances menu, currency logos)
- **Header balances menu.** Every row has a currency logo: crypto coins keep their coin images, local currencies get round flags (ARS, COP, BRL, MXN, PEN, CLP) and Bonus Balance gets a gold star. The right column has two lines: the value in USD (or the chosen fiat) on top and the native amount with its code below.
- **Hide zero balances is the last row**, under Wallet settings. On (default) hides every zero-balance row, crypto and local; the list scrolls inside the menu while Wallet settings and the toggle stay pinned at the bottom.
- **Local balances and Bonus Balance.** Sample rows with fixed rates (45,000 ARS = $37.50, bonus $50.00). Tapping a local row opens the wallet; Bonus Balance opens Bonuses.
- **Wallet settings.** The fiat dropdown shows flags in the button and the list; five currencies added (MXN, ARS, COP, PEN, CLP, 14 in total, also in the cashier Cash tab). The whole-header focus outline is gone (only the back button gets a ring), spacing is on the 16 / 8 scale, and Crypto / Fiat equivalent sit in two equal buttons.
- **FAQ.** The question row has no hover tint any more, so the padding no longer looks different from the answer.
- Everything from v105 is kept.

## Carried over from v105 (wallet design fixes, logic unchanged)
- The wallet logic is the one from your attached page (v100). The wallet script, styles, vault and fiat files are the same files; only design was fixed.
- **Stable size.** The dialog keeps one height (640, or the screen height minus 32) on Deposit, Withdraw and Vault; before, it jumped between 560 and 632 and the title moved.
- **Lists never clipped.** The coin and network lists open at full width inside the dialog; the body scrolls if the screen is short.
- **No duplicate label.** Single-network coins (Bitcoin, Litecoin) no longer repeat their ticker on the right of the row.
- **Even spacing.** Every block in a tab is 16 apart; label to field stays 8.
- **Address.** The deposit address wraps into two even lines on phones, no orphan character.
- Everything from v104 is kept.

## Carried over from v104- **Game page (like Gamdom).** The game window comes first. One control bar sits under it: back, Real / Demo, Deposit (real mode), favorite, theater (not on phones) and full screen. The balance was removed here (it stays in the header). Name, provider and max win form a collapsible strip with Overview and Rules; the "My rounds" tab is gone because round history is native to each game.
- **404 page.** Rebuilt inside the full site layout (header, menu, footer): whale-in-the-0 illustration, "This page took a dive", Back to lobby / Search games / Contact support, the requested path, four section cards and six popular games. Works from 1440 down to 390.
- Everything from v103 is kept.

## Carried over from v103- **Chat.** Alert controls removed: no "Mute chat alerts" button, no unread badge on the chat button.
- **One colour scheme.** The Appearance picker is gone from the sidebar, profile menu and profile page. The middle scheme (Deep) is the only one and is fixed.
- **Game card hover.** Darker overlay; Play is a solid blue button with a play icon, Favorite and Demo are outlined buttons with a clear hover state; name and provider are brighter.
- **FAQ "What is Whalebet.com?".** A normal chevron (rotates when open) instead of +/x; rows, answer and links sit on the 4/8/12/16/24/32 spacing scale; answer aligns with the question text, also on phones.
- **Menu badges.** VIP Club no longer has a "New" badge; only the Promotions counter remains.
- Everything from v102 is kept.

## Carried over from v102
- **Game card hover.** The hover covers the whole card: a rounded plate sits behind cover, name and players line and the card lifts 5 px. **Favorite** moved into the hover menu (Play full width, then Favorite and Demo). Favorites use the same list as the Favourites page and show a toast.
- **Sign in, sign up, password recovery and KYC.** One dialog with log in, sign up (strength meter, rules, 18+ and terms, promo code), six-digit e-mail code, welcome, reset password; a four-step identity verification with In review / Verified / Rejected screens. Open with `?modal=login|register|forgot|kyc`; "Log out" in the profile menu shows the signed-out header.
- **Account.** Tabs Overview (personal information, verification, security, VIP progress, recent activity), Transactions (time, type, amount, status and a copyable transaction ID, filters, load more), Statistics, **Sessions** (devices, sign out, recent sign-ins) and Settings (preferences, notification channels, responsible gaming).
- **Notifications.** A populated list with status chips, unread dots, All / Unread, Mark all as read and an unread counter on the bell (also on phones).
- **Menu badges.** A count on Promotions only (sidebar, collapsed rail, phone bottom bar). VIP Club has no badge.
- **Game page after Play.** Game bar (back, Real / Demo, balance, Deposit, Favorite, theater, full screen), 16:9 window with loading, running, error and low-balance states, info tabs.
- **States and pages.** Skeletons, empty / error / success / warning blocks, toasts, offline banner; 404, 500, maintenance, region and coming-soon pages; `design-reference.html` lists every component. Preview states: `account.html?txstate=loading|empty|error#transactions`.
- New copy is English only and needs the language table before launch.
- Everything from v101 is kept.


## Earlier: v101
- **Game cards are bigger.** Six cards across on desktop (it was eight): 182 px wide at 1440 and 205 px at 1920 (it was 134 and 151). Five across below 1360 px, four and a quarter on tablets, about three on phones. The cover is a little taller (25:32), the art sits on the content edge like the banners and headings, and the gap between cards is one value (12 px, 8 px on phones).
- **Hover overlay.** The Play / Demo overlay is now exactly the cover (same box, same 10 px radius) at every width; it was smaller than the card after the cards grew.
- **Sidebar spacing.**
  - The highlighted group (Weekly Leaderboard, VIP Club, Promotions, Free Money) has the same 4 px padding on all four sides, its rows are the same height and icon column as every other row, and in the collapsed rail the rows are 40 x 40 inside the pill instead of 41 px wide with 1 px on the right.
  - Groups are 8 px apart, the top and bottom of the rail are 16 px, and the Casino and Sports rows no longer have an extra 3 px / 1 px inside their lists.
  - The Casino and Sports labels and the arrows line up with every other row.
  - The tooltip in the collapsed rail opens 8 px outside the rail for every row and is centred on the row.
- **FAQ.** Intro padding 24, list padding 8, rows 8 apart, row padding 16; the open answer lines up with the question text and keeps 16 px at the bottom and right. On phones the title, the row numbers and the links share one left edge.
- **Chat.** The language list now opens over the whole chat width (12 px side margin, 8 px under the button), is opaque, sits above the chat and dims the messages while it is open. Footer padding is 12 on every side with 8 between the input and the Rules button. The floating chat and support buttons are 24 px from the bottom and the right content edge, 12 px apart.
- Everything from v100 is kept.

## Earlier: v100
- **Compact wallet, desktop and phone.** One dialog, 860 px wide and about 560 px tall for a deposit (it was 840 x 660). A 232 px rail holds the title, the Deposit / Withdraw / Vault tabs and your balance. The main side has the title, a Crypto | Cash switch and two fields side by side: **Select coin** and **Select network**.
- **Dropdowns instead of a stepper.** Each field opens a scrollable list under the pair (264 px tall, wheel and touch scrolling work). The coin list has search, Popular, More popular and All cryptos, balances, and (withdraw and vault) the hide-zero-balances switch. Network stays disabled until a coin is chosen, opens by itself after a multi-network coin, and is picked automatically for single-network coins. Escape closes the list first, the dialog second.
- **Deposit.** One card with the QR (136 px on desktop, up to 200 px on phones), the address with copy, coin and network, a warning and a hint. Withdraw: address, amount with Max, available balance. Cash: Currency and Method dropdowns (9 currencies; bank transfer, card, Swapped), amount with presets, account holder and IBAN. Vault: compact totals, Move to vault / Move to wallet, coin and amount, 25 / 50 / 75 % chips and the last 4 transfers.
- **Phone.** Fullscreen, the fields stack in one column, the balance is a slim row, the lists open inline.
- **Profile is a bottom sheet on phones.** At 700 px and narrower the profile menu slides up from the bottom (full width, 20 px top corners, grab handle, safe-area padding, scrolls when the screen is short). Desktop keeps the dropdown.
- **Fiat only when switched on.** The default is Crypto-only: the header, the balances list and the wallet show coin amounts (the rail shows 250 USDT). Fiat values appear only after the player turns on "Fiat equivalent" and picks a currency; choosing Crypto turns them off again. No currency is preselected anywhere, including Cash deposit and withdraw, which stay locked on "Choose a currency to continue" until one is chosen.
- **Clearer balances.** The rail card is now a neutral "Wallet balance" (all coins: a fiat total when fiat is on, otherwise "N coins" with the icons of the coins held) and is hidden on Deposit. "Available to withdraw" now lives only on Withdraw, next to the amount field and per coin, with the minimum, the network fee, a "You receive" line and a note when part of the coin is in the Vault. The Cash withdraw shows "Available to withdraw" in the chosen currency with a "converted at today's rates" note. Amounts below the minimum keep the button disabled.
- **The chosen currency is not remembered in Crypto mode.** A currency only counts while "Fiat equivalent" is on; choosing Crypto (or an old leftover value from an earlier visit) leaves the dropdown on "Select currency" and the switch reads "Fiat equivalent".
- **Escape** closes an open list first and no longer closes the whole wallet when the list is open.
- Everything from v99 is kept (fullscreen phone wallet, equal paddings, empty currency dropdown, phone lobby layout).

## Earlier: v99
(see v99 notes: phone lobby, currency dropdown, equal padding)

## Earlier: v98
- **Faster.** Eight page-level CSS rules (`html:has(...)`, `body:has(...)`, and a `.catalog:has(...)` rule) made the browser re-style the whole page, about 3,500 elements, every time anything was added anywhere. On the home page the live-wins ticker and chat feed trigger that several times a second. They are now plain flags on `html`, `body` and `.catalog`, set by `v98.js`. Idle style work on the home page fell from about 430 ms to about 20 ms per 4 seconds in the test browser. Smaller fixes: the player-count dots no longer animate forever (119 loops), the chat-open check is cached, and the mount hook runs at most 2.5 times a second.
- **Game card hover.** Rebuilt on Gamdom's model. The whole card (cover, name, Play / Demo overlay) is one element that lifts 5 px in 150 ms ease-out, so the overlay can no longer start late. The overlay now has exactly the cover's corner radius (it was 12 px over a 10 px cover). The extra card backing, drop shadow, image zoom and light sweep are gone. Cards that are not available in your region do not lift.
- **Wallet.** 840 x 660 (was 960 x 780), rail 196 wide, list 264 high. Mouse wheel and touch scrolling now work: the site's modal lock blocks scrolling in any dialog that is not marked `data-modal-scroll`, and the wallet body now is. The coin stack on the balance card is 28 px round chips, centered. The header balance coin was 4 px off centre inside its circle and is fixed.
- **Dropdowns.** The footer language select (and the staff Room select) now use the same custom dropdown as the sort and filter lists. No native select is left.
- **Main banners.** No looping motion: image drift, floating coins and tickets, the headline shimmer, entry fades, the hover zoom and sheen, and the count-up are removed. The text lines still take turns and the dots still slide.

## Earlier: v97
- **Wallet reworked.** Left rail with three tabs: Deposit, Withdraw and Vault. Buy and Redeem are gone. Phone: the tabs sit above the content as a three-part selector.
- **One scrollable crypto list**, no popups or nested panels. Search at the top, then Popular, More popular and All cryptos with sticky section headers. A chosen crypto collapses to a single row with Change; the network and address steps open below it one at a time. Withdraw and Vault also have a Hide zero balances switch.
- **Vault.** Move money between the wallet and a separate vault balance, per crypto, instantly and free. Vault money cannot be bet or withdrawn until it is moved back. The header balance follows the vault. Quick 25/50/75% and Max chips and the last transfers are shown. Stored in `wb.vault.v1` (`vault.js`).
- Cash flow, QR codes, copy and the fiat display currency are unchanged.

## Earlier: v96
- **Fiat display currency.** Header balance → Wallet settings has a new **Fiat currency** dropdown: USD, EUR, GBP, CAD, AUD, BRL, TRY, INR, NGN. The header balance, the balance list, the wallet dialog (balance card, coin rows, Cash withdraw limit) and the Cash currency default all follow it. Stored in `wb.wallet.fiat`. The rates are fixed placeholders in `assets/fiat.*.js`; a rates feed replaces them.
- **Wallet dialog no longer pops twice.** Every Crypto / Cash switch, coin pick or network pick used to rebuild the whole pane and replay the entrance animation on every step and on the coin list. Now only what is new animates: the step that just unlocked, or the list that was just opened. Switching Crypto / Cash does not animate at all.

## New in v95
- **Wallet rebuilt.** Tabs Deposit / Withdraw / Buy / Redeem. Deposit and Withdraw have a **Crypto | Cash** switch; each has its own steps. A balance card sits on top.
  - Crypto: 1 Select crypto (popular tiles first: BTC, ETH, USDT, USDC, LTC, SOL; then more popular: DOGE, XRP, BNB, TRX; then an "All cryptos" divider that opens the full list with search) -> 2 Select network (only the networks of that coin) -> 3 address + QR (Deposit) or address + amount (Withdraw).
  - Cash: Deposit 1 currency -> 2 payment method (Card, Apple Pay, Google Pay, Bank transfer, Swapped) -> 3 amount. Withdraw: Bank transfer, Card or Swapped, with account holder and IBAN for a bank transfer.
  - Steps stay locked until the one before is done.
- **Hide zero balances** switch (default on) in the header balance list and in the Withdraw coin list.
- **Game card hover** runs on one 150 ms timing: the whole card, including the Play / Demo overlay, lifts 5 px as one element.
- Tip tab removed from the wallet (tips were removed from the product).
- Addresses and balances are placeholders until the payment processor and the account system exist.

## Earlier: v94
- Home: "Continue playing" (members) and "Popular now" (visitors) lead the lobby.
- Game cards: provider name plus Play / Demo buttons on hover. Demo appends `demo=1` to the game URL; the real demo launch needs integration.
- Games not offered in the visitor's region show a dimmed "Not available in your region" card (not clickable; the game page shows the same note). Sample rule: about one game in six. Set `window.WB_GEO_BLOCKED = ['pgsoft-FortuneRabbit', ...]` (game ids) before the scripts load to supply the real list.
- Profile avatar ring shows progress to the next VIP level; VIP page has a "What's next" card.
- Chat: no alert badge or mute button (chat notifications removed), collapsed by default below 1600px. Keyboard: `/` search, `C` chat, `S` support. Support panel has "Report a problem".
- Wallet: "Last used" row on top of Deposit options (`wb.wallet.last`). No filter tabs.
- Bonuses: expiry countdown on active bonuses (`window.WB_BONUSES` item field `endsAt`, ms or ISO date).
- Sportsbook: "Repeat last bet" refills the slip with current odds.
- Not included: "Claim all".

# WhaleBet website — wb-lobby-v94

Built on v86 plus the v87–v94 layers.

## Open
Extract the whole ZIP and open `index.html`. Keep `assets/` next to the pages.

## New in v94
- Promotions: new **All** tab (default) lists every bonus with a status tag: Active, Available, and below them the past ones (Expired, Unclaimed, Inactive). Other tabs unchanged.
- Chat and Support: removed from the header, now a floating two-button dock at the bottom right (hidden on phones, where the bottom bar has them). The dock moves left when the chat panel is open; the Support panel opens beside its button; the dock steps aside while Rewards, Profile, Search or Notifications are open.
- Sidebar: Weekly Leaderboard, VIP Club, Promotions and Free Money now sit right under Home / Search / Favorites in an accented group (also in the phone menu).
- Live Wins label is a small uppercase tag.
- Layering: the chat language menu had a very large shadow that was cut off into a hard edge at the chat panel border. Dropdown shadows are now tight. Every popup was hit-tested for anything painting over it: none found.
- Wallet: the All / Crypto / Exchanges / Bank filter row is removed; all payment methods show at once.

## New in v92
- Lobby banners: one large scrolling banner with two small ones beside it (below it on narrow screens). The whole banner is the link; no buttons.
- Live Wins is a slim one-line strip.
- Promotions has four tabs: Available, Active, Cashback, Archived (expired, unclaimed, inactive).
- VIP ranks, thresholds, perks and reward values are in `assets/vip-config.js`, editable without a rebuild. Weekly cashback added.
- Chat: Rain Pool, tips and reports removed; reply and emoji stay. The wallet's "Tip User" entry is hidden too.
- Colour theme #2 (Deep) is the default.
- The leftover "Rank" tile in the Rewards panel is removed.
- Wallet layout and functions otherwise unchanged, waiting for Ami.

## Points to confirm
1. Bonus states: cashback is a bonus type rather than a state, and "expired" was listed both on its own and under "archived".
2. Rain was removed although the previous round asked for a smoother Rain Pool. Without reports, players can only use `/ignore`; there is no way to flag abuse or scams.
3. The VIP document lists rakeback, not cashback, and sets no reward amounts. "Up to 30%" cashback at every rank is an assumption.
4. "1/3 banners on the right" was built as two small banners, matching the mobile note.
5. Theme "#2" was read as Deep (second in the picker). If it meant the second new scheme, that is Abyss.
6. "+500% to start (first 4 deposits)" and "+100% first deposit up to 500 USD" both apply to the first deposit.

## New in v91
- Chat and bet list: a small flat emblem for each of the ten ranks.
- Water back on the VIP page (rank header, rank detail, club card, level-up); smoother, wavier Rain Pool (removed in v92).
- One-sided borders removed, row highlights are complete rounded shapes, tight padding fixed.
- Rank ring and hover no longer cut off.
- Rank page removed from the menus; `rank.html` forwards to the VIP Club.
- Colour theme picker is a small preview-only control, hidden on whalebet.com and whalebet.gg.

## New in v90
VIP (from the Whalebet VIP document)
- 10 ranks x 3 levels (Fangtooth to Leviathan), 30 thresholds by lifetime eligible settled real-money wagers in USD.
- Original animated creature for each rank, rank rail, perk table, all-levels list, level-up moment.
- Perks as in the document. No reward amounts are shown because the document sets none.

Motion
- Slower, softer card, banner, menu and pop-up movement; sections arrive as you scroll; richer Rain Pool (removed in v92).
- Switched off when the device asks for reduced motion.

Pages
- Promotions, Free Money, Providers, Account, Game, Help and policy pages, Leaderboard and Sportsbook share one layout.
- Demo and preview labels removed.

## Where the data is invented
The preview shows no labels, so keep the preview link inside the team. Invented: live wins, chat, player counts,
leaderboard, balances, the active bonus, cashback and archived bonus entries, the ReefRunner account (Viperfish II, $24,600 wagered), account transactions, statistics,
devices, and every sports team, score, odd and bet.

On `whalebet.com` and `whalebet.gg` (and subdomains) the build behaves as signed out: no invented activity,
no account, and an empty sportsbook. This is a safety net, not an integration.

## Needed before launch
- Sign-in, wallet, game launch, sportsbook feed and bet placement: connect the real services.
- Free Money tickets and account preferences are stored only in the browser. "Sign out" on a device only hides the row.
- No self-exclusion or limit-setting tool exists. "Limits & breaks" opens the Responsible Gaming page.
- The VIP document is marked as an internal proposal / draft: confirm it before publishing.
- The $15,000,000 monthly bonuses and 24/7 manager come from whalebet.com, not the VIP document: confirm they still apply.
- Spanish text for the new content is a draft.
- Footer links point to whalebet.gg; the new terms links point to whalebet.com.

## Hooks for the developer
- VIP progress: `window.WB_VIP = { wagered: 24600 }` then `dispatchEvent(new Event('wb:vip'))`.
- Level-up moment: `dispatchEvent(new CustomEvent('wb:level-up', { detail: { level: 5 } }))` (0–29). `?levelup=1` shows it.
- Player counts: `window.WB_LIVE_COUNTS = { "pgsoft-FortuneRabbit": 123 }` then `dispatchEvent(new Event('wb:live-counts'))`.
- Chat rank emblems are in `badges.*.js`.
- Bonus states (All, Active, Cashback, Archived tabs): `window.WB_BONUSES = { active: [{ key, title, line, progress, ends }], cashback: { current, history: [{ period, amount, status }] }, archived: [{ title, date, status }] }` then `dispatchEvent(new Event('wb:bonuses'))`. `status`: `paid`, `expired`, `unclaimed`, `inactive`.
- The "$6.20 so far this week" line on the cashback banner is fixed sample text in `banners.*.js`.
- Offers are fixed text in `banners.*.js` (lobby) and `pages.*.js` (Promotions); VIP data is in `vip-config.js`; the game list is `catalog.*.js`.

These changes sit on top of the compiled site (patched `app.*.js`, `lobby-ui.*.js`, `locale.*.js` plus added files).
Move them into the source before the next build.

Tested in Chromium only.
