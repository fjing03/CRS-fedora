# Timetable print ownership fills — compact SDD

Status: applied and verified. User approved darker ownership fills and thinner borders on both My Timetable printouts.

Independent read-only review: PASS (`/tmp/crs-print-fill-review.SSlgij/review.txt`). Use the Normal green pair for the two ownership swatches, and explicitly preserve the stronger red on owned holiday blocks.

## Decision

Print only. All four sheets use a uniform 1px block border. Student Timetable and Venue Timetable use a visibly darker fill for the lecturer’s own classes and the existing lighter fill for others, reusing `print-mine` and `print-others` and the existing paper palette. Hue still means status: green normal, blue replacement, red conflict/public holiday. My Timetable and Student My Timetable show the existing single fill for each status with a thinner border only. Do not change filters, type labels, data, screen styling, or the student’s identity.

## Acceptance and tasks

1. Give each paper status a stronger fill token (50% of the existing status hue on white versus 25% for others). Keep the dark paper text. Raise own-class metadata opacity to at least 0.90 where needed and check contrast on the resulting fills (4.5:1 readability benchmark for small text). Apply it only to `.print-mine`, including holiday red, and make all block borders 1px. No change to the three status key chips.
2. Put the two-swatch ownership hint below the three-chip status key in the shared print sheet. Copy: “Darker fill = your classes · Lighter fill = others’ classes”. Render it only for Student Timetable and Venue Timetable, independent of the status key so the hint stays visible in All Weeks. Retain the existing hiding of status chips on All Weeks. Check layout and page fit.
3. Update the existing density receipt (equal borders, preserved distinct fills) and add coverage for unowned pages, three statuses including public holiday, and ownership-hint visibility. Verify all four printouts in week and semester modes with real A4 landscape PDFs. Update page changelogs. Do not commit unrelated changes or push. No booking suite or database write.

## Verification

- All 15 Chromium print tests passed on `:8030` (`class_replacement_testing`). Assertions covered constant 1px paper borders, darker ownership fills in green/blue/red, dense mode, 4.5:1 contrast or better for sampled block metadata, and the unchanged screen and print-selection rules.
- Eight exported PDFs (Week 5 and whole semester on each of the four pages) remained one A4 landscape page each. Student Timetable `DSF2(S1)G1` was inspected in colour and grayscale. Both ownership sheets retain the two-swatch hint for All Weeks; both personal sheets omit it. Receipts: `/tmp/crs-print-fill-after/`.
- Pint, PHPStan and whitespace checks passed. No application data modified. Nothing staged or pushed.
