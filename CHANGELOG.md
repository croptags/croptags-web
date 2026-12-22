# CropTags changelog

Updates across the CropTags mobile app and consumer web portal.

## v1.4

Released on 2026-12-22.

### Mobile app

#### Sign in and profile

- The phone input formats Malaysian numbers as you type, matching the one-time code screen and Edit Profile.
- Invalid phone numbers show an inline error before sending a code, and the code screen shows separate messages for wrong, expired, and rate-limited attempts.
- Disabled action buttons across the app use a darker charcoal fill with white text for better contrast outdoors.
- Edit Profile keeps the login phone number read-only with a short note to contact a team admin for changes, and Email is optional.
- Profile now lists Edit profile and App language. Notification settings open from the bell screen gear icon.

#### Home dashboard and notifications

- The Home weather card shows a five-day rainfall summary with a dry cloud icon on 0 mm days and a solid top shield behind the status bar while scrolling.
- The notification inbox supports five alert types across All, Weather, and Activity tabs: daily morning rain forecasts with rainfall amount in millimeters, daily evening harvest summaries, team care activity updates, open tree issues, and private sync confirmations.
- Switch Farm uses a tree icon, highlights the selected farm row, and cleans up row punctuation.

#### Tree history, calendar filters, and care logging

- Calendar view in Tree History opens a filter sheet that lists only the activity types logged in the viewed month.
- Calendar view removes the duplicate bottom pill row and clears active filters that do not appear when you step to another month.
- List view in Tree History keeps Date, Event type (now including Mark Healthy), and Logged for filters.
- Calendar day sheets include previous and next buttons to step between days that have logs.
- Add Log and Edit Log pin the top header so form fields scroll cleanly below the Android status bar.
- Dosage unit buttons use the order g, kg, L, ml across Add Log, Edit Log, and Edit Product.
- Water Volume inputs use a white bordered field labeled in Litres.
- Edit Product shows comma-separated log counts and matches the darker charcoal disabled Save changes button.
- The tree picker sheet for groups opens taller with larger selection circles, and long group tags stay untruncated on the Tree Directory.

#### Date selection, scanning, and yield analytics

- Home, Care Log, Tree Harvests, and Yield share one Select dates sheet that blocks future end dates.
- The Bind Fruit modal adds a dark translucent header behind the status bar and bottom safe area padding.
- Yield ranks the top five variety legend colors by farm-wide tree count, groups remaining varieties under Others, and uses bordered legend pills.
- Empty Yield periods show only the Bind fruit button.

## v1.3b

Released on 2026-11-29.

### Mobile app

#### Calendar date picker, splash animation, and brand logo

- Log, tree, and planting job forms now use a shared calendar bottom sheet instead of the operating system date picker, so date selection looks identical on Android, iOS, and web.
- The custom date range view on the Yield tab uses the same calendar sheet with range highlighting between the start and end dates.
- The splash screen waits for the native launch screen to hide, then plays a circular wipe from the bottom left that turns the lime screen into orchard green with a white wordmark.
- Sign-in screens, the splash screen, and app launcher icons now use the updated CropTags wordmark and leaf mark.

### Consumer web

#### Tree detail page

- Care record icons and badge colors on the tree detail page match the activity log icons and colors in the mobile app.

## v1.3a

Released on 2026-11-29.

### Mobile app

#### Yield chart and large orchard support

- The Yield chart groups harvests by day for 7 days, by week for 30 and 90 days, and by month for 1 year and All time.
- Users can switch the Yield chart between stacked bars and multi-variety lines.
- Tapping any bar or time point on the Yield chart shows the date period, total fruit count, and breakdown by variety.
- Farms with more than five harvested varieties show the top five varieties individually and group the rest under Others.
- Large harvest totals use compact thousand labels on the chart axis and comma-separated numbers on summary cards.
- Recent bindings on the Yield tab group scanned fruits by tree and harvest date. Users can tap a row to see individual sticker codes or open the tree page, and tap Show more to load older batches.
- The Tree Directory, tree group selector, and maintenance log tree picker now load up to 2,500 trees per farm.

## v1.3

Released on 2026-11-28.

### Mobile app

#### Bug fixes and offline sync recovery

- Photo and CSV uploads now read file bytes through Expo FileSystem. This fixes photo upload failures on Android.
- All log forms replace manual date text fields with a native calendar date picker.
- The offline sync queue rejects invalid entries instead of retrying them forever.
- Unsynced log cards show the failure reason with Edit and Retry and Discard actions. Tapping the sync banner opens the pending queue.
- Timestamps guard against invalid dates instead of showing NaN.

#### Tank-mix logging and water dilution

- Users can tap Add another activity in one session and save all entries together.
- Foliar Fertilizer, Soil Drenching, Pesticide, and Fungicide logs include an optional water volume field in liters.
- The water volume carries over to the next activity added in the same session.

#### Labels, icons, and filters

- The app renames Foliar to Foliar Fertilizer and standardizes Fertiliser to Fertilizer.
- Harvest, Fertilizer, Foliar Fertilizer, and Pesticide use the updated icons.
- The Home weather card replaces the rained days badge with plain location text.
- Home recent logs remove the variety filter, default to Last 7 days, and order the date dropdown as Last 7 days, Last 30 days, and All dates.
- Block log titles show only the block name, such as Block A, across Home, Logs, and Tree Detail screens.
- The Trees tab orders the sort dropdown as A to Z, Yield high to low, and Most recent care.
- Every tree card in the Trees tab shows a green Healthy badge or a yellow Needs Attention badge.
- Custom group creation, editing, and deletion live inside the Trees group filter dropdown. The Trees header removes the top-right Groups button.
- Varieties on the Yield tab act as checkboxes. Unticking a variety hides it from the chart, total harvest count, and recent bindings list.
- Variety dropdowns include all 162 Department of Agriculture registered durian clones with commercial varieties listed first and a built-in search bar.

### Consumer web

#### Tree detail page

- The public tree detail page shows whole-farm, block, group, and single-tree care logs so it matches the mobile app timeline. Internal symptom photos stay hidden.
- Harvest logs group bound fruits by day and show fruit quantity with the durian icon instead of weight in kilograms.
- The tree detail header shows a green Healthy badge or a yellow Needs Attention badge based on tree status.
- Labels and translations use Fertilizer and Foliar Fertilizer, show water volume when recorded, and use the updated care icons.
- The taste profile card renders half-star ratings and hides empty star rows when a heritage clone has no published sensory scores.

## v1.2

Released on 2026-11-28.

### Mobile app

#### Startup and layout

- The app opens with a two-step animated splash screen that starts on lime green and fades to orchard green.
- The Home, Trees, and Logs tabs have updated header spacing, rainfall card alignment, and list padding.

#### Sign-in and farm access

- Users sign in with a phone number and one-time passcode. Each account sees only its assigned farms.
- The app clears cached local orchard data whenever a user signs out or switches accounts.
- Expired sessions prompt the user to sign in again, and restricted actions show a permission notice.

#### Maintenance logging and orchard tools

- Care logs support nine activity types: Fertilizer, Pesticide, Fungicide, Foliar, Soil Drenching, Watering, Pruning, Needs Attention, and Mark Healthy.
- Notes and remarks are optional across all logging forms.
- Dosage inputs accept grams, kilograms, milliliters, and liters.
- Each user has a private list of saved products for repeat entry.
- Users can attach multiple symptom photos to a log. The app queues uploads when offline.
- Users can organize trees into custom groups. Group logs appear on the timeline of every member tree.
- The fruit binding screen supports continuous batch QR scanning without reopening the camera between fruits.
- Log cards on the Home and Logs tabs expand to show product details, notes, photos, and metadata.
- Users can edit tree details and edit or delete maintenance logs from the app.

#### Notifications

- The Home screen shows an unread notification bell badge that opens an in-app inbox.
- Owners receive rain alerts, rolling 30-minute activity digests, and immediate Needs Attention alerts. All three alerts are turned on by default.

### Consumer web

#### Tree detail page

- The public tree detail page shows all nine activity types in English, Bahasa Melayu, and Chinese.
