# Changelog — Shared page loader

## 2026-11-20 — Initial open and refresh

- Added one centred **Loading…** spinner to the full-page layout for all timetable and replacement screens, plus the login/account, settings, welcome, dashboard and Access Denied screens.
- Shown only when a fresh page is still starting after 150 ms. Week and filter changes, Livewire updates and soft navigation do not show it. Reduced motion keeps the label and ring without spinning.
- A ready page is revealed without waiting for images. The loader stays hidden without JavaScript, clears if startup stalls and never prints.
- No route, timetable copy, in-page loading state or data changes. Design and verification: `.sdd/changes/initial-page-loader/`.
