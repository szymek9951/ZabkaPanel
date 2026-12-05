# ŻabkaPanel – aktualizacja pełnego ekranu na komputerze

Wgraj zawartość tego ZIP-a do głównego katalogu repozytorium GitHub Pages, zastępując poprzednie pliki (w tym `index.html`, `manifest.webmanifest`, `service-worker.js` oraz katalog `icons`).

## Pełny ekran
- Aplikacja nadal uruchamia się jako osobne okno PWA (`standalone`).
- Na komputerze pojawia się krótka podpowiedź: użyj F11 albo przycisku „Pełny ekran”.
- Po skutecznym użyciu przycisku aplikacja zapamiętuje preferencję i przy kolejnym uruchomieniu próbuje ponownie włączyć fullscreen.
- Chrome może zablokować automatyczne wejście w fullscreen bez kliknięcia/klawisza. W takim przypadku użyj F11 lub przycisku w aplikacji.

Pozostałe pliki i ikony PWA pozostają w pakiecie. Po wdrożeniu zamknij i ponownie uruchom zainstalowaną aplikację; jeśli stara wersja się utrzymuje, odśwież stronę lub uruchom aplikację ponownie, aby Service Worker pobrał nową wersję.
