# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Desktop landing: React, Vite, TypeScript, Tailwind CSS and shadcn/ui, based on leoMirandaa/shadcn-landing-page (chosen by the user). Source in `web/`, built as static files into `docs/home/` for GitHub Pages. The phone controller in `docs/` stays plain HTML/JS.

## Users

- Just Dance Legacy players on Windows PCs who want to play with phones instead of buying controllers or a Kinect.
- Desktop visitors (PC, laptop, tablet) arrive to download the program from the releases page.
- Phone visitors use the same site as the controller (installable PWA) and must keep reaching it.

## Product Purpose

JD CONTROL is a free GPL-3.0 Windows mod for Just Dance Legacy on PC. It turns phones into controllers (menus and accelerometer scoring) without patching the game, and joins several PCs in an online room.

## Positioning

It talks to the interface `Legacy.exe` already exposes, so the game is not modified. Any phone browser becomes a controller; a public tunnel and a matchmaking backend let phones and PCs join from other networks.

## Operating Context

- Releases: https://github.com/nxx-sudo/JD-Control/releases
- Repository and docs: https://github.com/nxx-sudo/JD-Control (README is the documentation)
- Community: https://discord.gg/Bd2JGhfmFJ
- Site: https://nxx-sudo.github.io/JD-Control/

## Capabilities and Constraints

- Languages: English, Spanish and Portuguese (Brazil), detected from the visitor.
- Windows 10/11 and the original game are required.
- The latest version shown must come from the published GitHub release, not a guess.

## Brand Commitments

- Name: JD CONTROL.
- Font: Zalando Sans 1.7, Bold for titles and Light for everything else, no italics (`docs/fonts/ZalandoSans-*.ttf`, SIL OFL 1.1).

## Evidence on Hand

- Panel and phone screenshots in `docs/*.png`.
- No hero image yet: the user will provide a reference before one is made. Do not fabricate one.
- No testimonials, user counts or download numbers to quote.

## Product Principles

- The download is the one primary action on desktop.
- The repository holds the details; the site stays short.
- Phones must never lose the controller.
