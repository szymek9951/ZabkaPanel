# ŻabkaPanel – PWA

Gotowy pakiet aplikacji ŻabkaPanel do opublikowania na GitHub Pages.

## Zawartość
- `index.html` – aktualna aplikacja (zachowane dotychczasowe funkcje i konfiguracja Supabase)
- `manifest.webmanifest` – ustawienia instalowanej aplikacji
- `service-worker.js` – cache aplikacji i podstawowy dostęp do ekranu aplikacji offline
- `icons/` – ikona z dostarczonego pliku w rozmiarach wymaganych przez PWA

## Publikacja na GitHub Pages
1. Zaloguj się do GitHub i utwórz nowe repozytorium, np. `zabkapanel`.
2. Ustaw repozytorium jako **Public** (albo sprawdź dostępność Pages dla swojego planu).
3. Wgraj wszystkie pliki i foldery z tego pakietu do głównego katalogu repozytorium. Ważne: `index.html` musi leżeć w katalogu głównym.
4. Wejdź w **Settings → Pages**.
5. W sekcji **Build and deployment** wybierz **Deploy from a branch**, gałąź `main` i katalog `/ (root)`, a następnie kliknij **Save**.
6. Po zakończeniu publikacji GitHub pokaże adres strony. Otwórz go przez HTTPS.

## Instalacja na urządzeniu
- Android/Chrome: otwórz adres aplikacji i wybierz „Zainstaluj aplikację” lub „Dodaj do ekranu głównego”.
- iPhone/iPad/Safari: otwórz adres, wybierz „Udostępnij” → „Do ekranu początkowego”.
- Komputer: użyj ikony instalacji w pasku adresu przeglądarki, jeśli jest dostępna.

## Ważne
- PWA wymaga HTTPS; GitHub Pages zapewnia HTTPS.
- Service worker zapisuje pliki interfejsu, ale logowanie, grafik i dane wymagają połączenia z internetem i działają przez skonfigurowany Supabase.
- Nie zmieniałem kluczy ani konfiguracji Supabase. Przed udostępnieniem repozytorium upewnij się, że reguły RLS i uprawnienia w Supabase są prawidłowo ustawione. Klucz publishable/anon może być używany po stronie przeglądarki tylko przy poprawnie skonfigurowanych politykach bezpieczeństwa.
