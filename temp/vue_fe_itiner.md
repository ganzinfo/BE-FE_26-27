# Vue 3 & JS Frontend Tanuló Itiner (32 kis lépésben)

Ez a terv pontosan a jelenlegi **BE–FE** projektedre épül: kiindul a már meglévő belépési folyamatból ([App.vue](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/FE/src/App.vue), [LoginForm.vue](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/FE/src/components/LoginForm.vue), [TestLoginButtons.vue](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/FE/src/components/TestLoginButtons.vue)), és fokozatosan beköti a backend összes meglévő végpontját (`/api/users`, `/api/users/pages`, `/api/users/search`, `/api/tasks`, `/api/taskusers`), miközben az általános **JS frontend** és a **Vue 3** specifikus tudást is középhaladó szintre emeli.

```mermaid
flowchart LR
  P1["1. Alapok és komponensek (1-5)"] --> P2["2. Auth és API réteg (6-11)"]
  P2 --> P3["3. Listák, keresés, lapozás (12-18)"]
  P3 --> P4["4. Űrlapok és CRUD (19-24)"]
  P4 --> P5["5. Architektúra és Routing (25-29)"]
  P5 --> P6["6. Minőség és Élesítés (30-32)"]
```

---

## 1. Fázis: Alapok megszilárdítása a meglévő kódon (1–5. lépés)

- [ ] **1. Halott kód takarítása és Vue DevTools használata**
  - **JS / FE:** Projektstruktúra tisztán tartása, fejlesztői eszközök (Network, Console, DevTools) tudatos használata.
  - **Vue:** A `vite-plugin-vue-devtools` komponensfa és esemény-idővonal (Timeline) kipróbálása `npm run test` módban.
  - **Feladat:** Nézd át, használja-e bármi a [HelloWorld.vue](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/FE/src/components/HelloWorld.vue)-t (ha nem, törölhető), és ellenőrizd DevToolsban az `App → LoginForm → TestLoginButtons` láncot.

- [ ] **2. Globális CSS vs. komponenshez kötött stílusok (`<style scoped>`)**
  - **JS / FE:** CSS névtér-ütközések (class név ütközés nagy appban) problémája és komponens-izoláció.
  - **Vue:** `<style scoped>` működése (`data-v-*` attribútum generálás a HTML elemekre).
  - **Feladat:** A [style.css](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/FE/src/style.css)-ből a `.test-buttons` / `.test-btn` stílusok átemelése a [TestLoginButtons.vue](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/FE/src/components/TestLoginButtons.vue) saját `<style scoped>` blokkjába.

- [ ] **3. Származtatott állapotok: `computed()`**
  - **JS / FE:** Miért jobb a számított értéket gyorsítótárazni, mint minden rendereléskor újraszámolni.
  - **Vue:** `computed()` vs. sima függvény a sablonban (csak akkor számol újra, ha a függősége változik).
  - **Feladat:** Az [App.vue](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/FE/src/App.vue)-ban a `formatRole(currentUser)` és a felhasználó megjelenítendő nevének átírása `computed()` értékekre (`displayName`, `roleLabel`, `isAdmin`).

- [ ] **4. Új gyerek komponens és típusos `defineProps`**
  - **JS / FE:** Komponensek felbontása (*Single Responsibility Principle*), adatfolyam felülről lefelé.
  - **Vue:** `defineProps` objektum formában (`type`, `required`), különbség a sima tömbös és a validált prop definíció között.
  - **Feladat:** A belépés utáni `<section>` kiszervezése az [App.vue](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/FE/src/App.vue)-ból egy új `UserProfileCard.vue` komponensbe (`user` proppal és `logout` emittel).

- [ ] **5. Sablonok újrafelhasználása: `<slot>`**
  - **JS / FE:** Kompozíció öröklődés helyett (doboz/keret és tartalom szétválasztása).
  - **Vue:** Alapértelmezett `<slot />` és nevesített slotok (`<slot name="header" />`, `#header`).
  - **Feladat:** Egy `BaseCard.vue` keretkomponens létrehozása, amely egységes kártya-kinézetet ad a `LoginForm`-nak és a `UserProfileCard`-nak is.

---

## 2. Fázis: Hitelesítés és központi API kommunikáció (6–11. lépés)

- [ ] **6. Központi HTTP kliens (`src/api/client.js`)**
  - **JS / FE:** `fetch` API mélyebben, DRY elv (ne ismételd mindenütt a `headers` és `response.json()` hibakezelést), saját `ApiError` osztály.
  - **Vue:** Tiszta JS modulok szétválasztása a `.vue` fájloktól (nem minden kód való komponensbe).
  - **Feladat:** Készíts egy `apiFetch(url, options)` függvényt, és cseréld le rá a `LoginForm.vue`-ban lévő közvetlen `fetch('/api/login', ...)` hívást.

- [ ] **7. Automatikus `Authorization: Bearer` token csatolás**
  - **JS / FE:** HTTP fejlécek, Bearer token hitelesítés (ahogy a [BE/controller/userController.js](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/BE/controller/userController.js#L40-L45) elvárja).
  - **Vue:** A bejelentkezett állapot és a token olvasása egy közös helyről.
  - **Feladat:** Az `apiFetch` automatikusan olvassa ki a mentett tokent, és tegye rá az `Authorization: Bearer <token>` fejlécet minden kérésre (kivéve, ha nincs token).

- [ ] **8. Globális `401` (lejárt / érvénytelen token) kezelés**
  - **JS / FE:** HTTP státuszkódok (`200`, `201`, `400`, `401`, `403`, `500`) egységes kezelése.
  - **Vue:** Reaktív állapot visszaállítása hiba hatására.
  - **Feladat:** Ha a backend `401`-et ad vissza, az alkalmazás automatikusan törölje a `localStorage`-ből az `authUser`-t, állítsa `null`-ra a felhasználót, és jelezze a belépő képernyőn, hogy lejárt a munkamenet.

- [ ] **9. Életciklus kampók (`onMounted`) és munkamenet-ellenőrzés**
  - **JS / FE:** Miért nem elég vakon megbízni a `localStorage`-ben tárolt adatban (a szerverközpontú igazság elve).
  - **Vue:** Komponens életciklus (`setup` → `onMounted` → frissítések → `onUnmounted`).
  - **Feladat:** Az `App.vue` `onMounted` fázisában (ha van mentett token) hívd meg a `BE` `GET /` végpontját (ahogy a [BE/index.js](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/BE/index.js#L36-L57)-ben van), és ellenőrizd, hogy a token még él-e.

- [ ] **10. Állapotváltozások figyelése (`watch` vs. `watchEffect`)**
  - **JS / FE:** Mellékhatások (*side effects*) kezelése adatváltozáskor.
  - **Vue:** Mikor használj `computed`-ot (értéket számol) és mikor `watch`-ot (akciót futtat, pl. DOM/title/API hívás).
  - **Feladat:** `watch`-csal figyeld a `currentUser`-t: belépéskor írd át a `document.title`-t (pl. `Bejelentkezve: ...`), kijelentkezéskor állítsd vissza.

- [ ] **11. Környezeti változók (`.env` fájlok Vite-ban)**
  - **JS / FE:** Konfiguráció elválasztása a kódtól, miért veszélyes titkokat frontend `.env`-be tenni (minden `VITE_*` változó látszik a böngészőben!).
  - **Vue / Vite:** `import.meta.env.MODE`, `.env.development`, `.env.test` működése.
  - **Feladat:** A `TestLoginButtons` megjelenítését kösd egy `VITE_SHOW_TEST_BUTTONS=true` változóhoz `.env.test`-ben (a puszta `MODE === 'test'` mellett vagy helyett).

---

## 3. Fázis: Listák, keresés, lapozás a BE adatokkal (12–18. lépés)

- [ ] **12. Lista kirajzolás: `v-for` és a `:key` szerepe**
  - **JS / FE:** Tömbök bejárása, egyedi azonosítók fontossága DOM-frissítéskor.
  - **Vue:** Hogyan párosítja a Virtual DOM a régi és új elemeket a `:key="user.id"` alapján (miért okoz bugot a tömbindex kulcsként).
  - **Feladat:** Készíts `UsersList.vue` komponenst, amely lekéri és megjeleníti a `GET /api/users` eredményét.

- [ ] **13. Töltés, hiba és üres állapotok tiszta kezelése**
  - **JS / FE:** Aszinkron UI állapotgép (`idle` / `loading` / `success` / `error`), `try / catch / finally`.
  - **Vue:** `v-if` / `v-else-if` / `v-else` lánc tiszta alkalmazása a sablonban.
  - **Feladat:** A `UsersList.vue` mutasson töltési jelzőt, hiba esetén „Újrapróbálás” gombot, üres eredménynél pedig barátságos üzenetet.

- [ ] **14. Szerveroldali keresés és lapozás bekötése**
  - **JS / FE:** Query paraméterek biztonságos összeállítása (`URLSearchParams`, pl. `?search=...&page=...`).
  - **Vue:** Két összefüggő API-hívás koordinálása (`Promise.all`).
  - **Feladat:** Kösd be a `BE` `GET /api/users/pages?search=...` (összes oldal/darabszám) és `GET /api/users/search?search=...&page=...` (adott oldal nevei) végpontjait ([userRouter.js](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/BE/router/userRouter.js#L10-L20)).

- [ ] **15. Keresés optimalizálása: Debounce**
  - **JS / FE:** `setTimeout`, `clearTimeout`, closure – hogyan akadályozzuk meg, hogy 10 karakter begépelése 10 felesleges API-kérést indítson.
  - **Vue:** `watch` + takarítás (`onCleanup` callback a `watch`-on belül!).
  - **Feladat:** A keresőmező csak 300 ms gépelési szünet után indítsa el a `/api/users/pages` és `/api/users/search` lekéréseket (és gépeléskor állítsa vissza az oldalszámot 1-re!).

- [ ] **16. Versenyhelyzetek (*Race Conditions*) kivédése `AbortController`-rel**
  - **JS / FE:** Aszinkron válaszok sorrendjének problémája (haladó FE-skill!), `AbortController` + `signal` átadása a `fetch`-nek, `AbortError` kiszűrése.
  - **Vue:** Régi kérés leállítása új kérés indításakor vagy komponens eltűnésekor (`onUnmounted`).
  - **Feladat:** Egészítsd ki az `apiFetch`-et és a keresést úgy, hogy egy új keresés megszakítsa a még futó előző kérést.

- [ ] **17. Saját kétirányú komponens: `PaginationBar.vue` (`defineModel`)**
  - **JS / FE:** Határérték-kezelés (`page < 1`, `page > totalPages`), tiszta interfész komponensek között.
  - **Vue:** A `v-model` működése saját komponenseken (`defineModel()` Vue 3.4+-ban vs. a régi `modelValue` + `update:modelValue`).
  - **Feladat:** Készíts egy újrafelhasználható `PaginationBar.vue` komponenst (`v-model:page="currentPage"` és `:total-pages="totalPages"`).

- [ ] **18. Második entitás (`TasksList.vue`) és kliens oldali szűrés/rendezés**
  - **JS / FE:** Immutábilis tömbműveletek (`.filter()`, `[...arr].sort()` – miért ne mutáld közvetlenül a `ref` tömböt `.sort()`-tal!).
  - **Vue:** `computed()` alapú azonnali kliens oldali szűrés és rendezés.
  - **Feladat:** Kérd le a `GET /api/tasks` adatokat ([taskRouter.js](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/BE/router/taskRouter.js#L8)), és adj hozzá kliens oldali rendezést / keresést.

---

## 4. Fázis: Űrlapok, validáció és CRUD műveletek (19–24. lépés)

- [ ] **19. Új felhasználó létrehozása (`POST /api/users`)**
  - **JS / FE:** `POST` kérés, `201 Created` válasz feldolgozása, állapot frissítése új elem hozzáadása után.
  - **Vue:** Összetett űrlap állapota (`reactive()` vs. több `ref()`, és az űrlap visszaállítása sikeres küldés után).
  - **Feladat:** Készítsd el a `CreateUserForm.vue` komponenst a `BE` által várt mezőkkel (`firstName`, `lastName`, `email`, `birthYear`, `password`, `isAdmin`).

- [ ] **20. Kliens oldali vs. szerver oldali validáció**
  - **JS / FE:** Miért kell a kliensen *is* validálni (UX) és a szerveren *is* (biztonság); reguláris kifejezések / beépített HTML5 + JS ellenőrzések.
  - **Vue:** Mezőnkénti hibaüzenetek objektumban (`errors.email`, `errors.birthYear`), dinamikus CSS osztályok (`:class="{ 'is-invalid': errors.email }"`).
  - **Feladat:** Tükrözd a [BE/middleware/userValidator.js](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/BE/middleware/userValidator.js) szabályait (valós email, születési év `1900` és az aktuális év között), és jelenítsd meg a backend `400`-as hibáit is.

- [ ] **21. Újrafelhasználható `FormInput.vue` (`defineModel` + `$attrs`)**
  - **JS / FE:** Komponens-ergonómia, kódduplikáció megszüntetése.
  - **Vue:** `defineModel()` + attribútum-öröklődés (`inheritAttrs: false` és `v-bind="$attrs"` az `<input>`-ra, hogy `type`, `placeholder`, `required` automatikusan átmenjen).
  - **Feladat:** Cseréld le a `CreateUserForm` (és opcionálisan a `LoginForm`) ismétlődő `<div class="field">` blokkjait a saját `FormInput.vue`-ra.

- [ ] **22. Felhasználó logikai törlése (`DELETE /api/users/:id`)**
  - **JS / FE:** Optimista vs. pesszimista UI frissítés (azonnal töröljük a listából vagy várjuk meg a `200 OK`-t?).
  - **Vue:** Esemény továbbítása listaelemből szülőnek (`@delete="handleDeleteUser(user.id)"`).
  - **Feladat:** Tegyél törlés gombot a felhasználók mellé, és hívd meg a `DELETE /api/users/:id` végpontot ([userRouter.js](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/BE/router/userRouter.js#L33)).

- [ ] **23. Saját megerősítő modal (`ConfirmModal.vue`) és `<Teleport>`**
  - **JS / FE:** Billentyűzet-események (`Escape` lenyomására záródjon), akadálymentesség alapjai (fókusz, `role="dialog"`), `window` eseményfigyelők eltakarítása!
  - **Vue:** `<Teleport to="body">` (miért fontos, hogy a modal ne ragadjon be egy `overflow: hidden` vagy `z-index` szülőbe).
  - **Feladat:** Törlés előtt a böngésző csúnya `confirm()` ablaka helyett jelenjen meg a saját `ConfirmModal.vue`.

- [ ] **24. Értesítési (Toast) rendszer**
  - **JS / FE:** Időzített értesítési sor kezelése (`crypto.randomUUID()` egyedi azonosítókhoz, automatikus eltávolítás `setTimeout`-tal).
  - **Vue:** `<TransitionGroup>` animáció listaelemek megjelenésekor és eltűnésekor.
  - **Feladat:** Készíts egy `ToastContainer.vue` sávot, amely sikeres létrehozáskor/törléskor vagy hibánál felugró üzenetet ad.

---

## 5. Fázis: Architektúra, jogosultságok és routing (25–29. lépés)

- [ ] **25. Logika kiszervezése: Composables (`useAuth.js`, `useUsers.js`)**
  - **JS / FE:** Üzleti logika és megjelenítés (UI) tiszta szétválasztása.
  - **Vue:** Saját `use*` függvények írása, amelyek `ref`-eket és `computed`-okat adnak vissza (a Composition API igazi ereje).
  - **Feladat:** Szervezd ki a bejelentkezés/kijelentkezés logikáját `src/composables/useAuth.js`-be, a felhasználók lekérését/keresését pedig `useUsers.js`-be.

- [ ] **26. Többoldalas navigáció: `vue-router`**
  - **JS / FE:** Client-side routing (History API: `pushState`), hogyan működnek az URL-ek oldalújratöltés nélkül egy SPA-ban.
  - **Vue:** `vue-router` telepítése, `views/` vs. `components/` mappa elkülönítése, `<RouterLink>` és `<RouterView>`.
  - **Feladat:** Hozz létre külön oldalakat: `/login`, `/users`, `/tasks`, és egy `*` (404 – Nem található) oldalt.

- [ ] **27. Navigációs őrök (Route Guards) és szerepkör-védelem**
  - **JS / FE:** Kliens oldali jogosultságkezelés (UI védelme) vs. szerver oldali jogosultságkezelés (valódi biztonság).
  - **Vue:** `router.beforeEach(...)` és útvonal-metaadatok (`meta: { requiresAuth: true, requiresAdmin: true }`).
  - **Feladat:** Védd le az útvonalakat: vendég csak `/login`-ra mehet, belépett user a `/users` és `/tasks` oldalakra, admin pedig az admin oldalra is.

- [ ] **28. Admin-only funkció: `GET /api/taskusers`**
  - **JS / FE:** `403 Forbidden` (van belépve, de nincs joga) megkülönböztetése a `401`-től.
  - **Vue:** Feltételes menüpont (`v-if="isAdmin"`) + kapcsolódó adatok megjelenítése táblázatban.
  - **Feladat:** Készítsd el a `TaskAssignmentsView.vue` nézetet a `GET /api/taskusers` végpontra ([taskRouter.js](file:///d:/_MEGA_230717/PROG/FE-BE-26-27/BE-FE_26-27/BE/router/taskRouter.js#L11)), és teszteld a két tesztgombbal (`admin1` látja, `daniel.toth@example.com` nem!).

- [ ] **29. Globális állapotkezelés: `Pinia`**
  - **JS / FE:** Központosított állapot (*Single Source of Truth*), mikor elég egy Composable és mikor jobb egy Store.
  - **Vue:** `defineStore`, `state` / `getters` / `actions`, valamint a Pinia időutazás és állapot-ellenőrzés a Vue DevToolsban.
  - **Feladat:** Alakítsd át a `useAuth`-ot és a toast értesítéseket Pinia store-okká (`useAuthStore`, `useToastStore`).

---

## 6. Fázis: Minőség, teljesítmény és élesítés (30–32. lépés)

- [ ] **30. Kódminőség és típusellenőrzés (ESLint + JSDoc / TypeScript ízelítő)**
  - **JS / FE:** Statikus kódelemzés, miért érdemes még JS projektben is JSDoc típusokat (`@param`, `@returns`) vagy TypeScriptet használni.
  - **Vue:** `eslint-plugin-vue` szabályok (pl. `:key` kötelezése, fel nem használt változók, props mutáció tiltása).
  - **Feladat:** Állíts be ESLint + `eslint-plugin-vue` ellenőrzést a `FE` mappában (`npm run lint`), és javítsd a jelzett hibákat.

- [ ] **31. Automatizált tesztelés (`Vitest` + `@vue/test-utils`)**
  - **JS / FE:** Unit teszt vs. komponens teszt, `fetch` mockolása tesztben (`vi.fn()`).
  - **Vue:** Komponens felmountolása tesztben (`mount`), kattintás szimulálása (`trigger('click')`), `emitted()` ellenőrzése.
  - **Feladat:** Írj tesztet a `TestLoginButtons.vue`-ra (kattintáskor tényleg kiváltja-e a `fill-credentials` eseményt a várt adatokkal?), valamint egyet a validátorra vagy `LoginForm`-ra.

- [ ] **32. Éles build (`npm run build`) és teljes Full-Stack összekötés**
  - **JS / FE:** Mi történik `build` közben (tree-shaking, minification, code splitting), és **miért szűnik meg a Vite proxy élesben**!
  - **Vue / Vite:** `FE/dist` mappába forduló statikus fájlok + `vue-router` *history mode* probléma (frissítéskor miért ad 404-et a szerver fallback nélkül).
  - **Feladat:** Építsd le a `FE`-t (`npm run build`), nézd meg a `dist/` tartalmát, és próbáld ki, hogyan tudja az Express `BE` (`express.static`) kiszolgálni az elkészült frontendet egyetlen szerverről!
