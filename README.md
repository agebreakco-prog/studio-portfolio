# Studio Portfolio - Statamic 5 Starter Kit


A quiet, gallery-style portfolio for artists, illustrators and photographers. Works are grouped into series, each work has medium, size, year and availability, and a commissions form turns visitors into clients.

## What is inside
- Collections: Pages, Works, Series, Commissions page
- Globals: site name, tagline, contact, social links
- Masonry-free responsive grid with Glide image resizing, series filtering, work detail pages with prev/next
- Commissions request form (Statamic Forms)
- Sample content for a fictional studio ("Mara Lind Studio")
- Tailwind CSS 4 via Vite, no CDN scripts


## Requirements
PHP 8.2+, Composer, Node 18+, a fresh Statamic 5 site (`composer create-project statamic/statamic my-site`).

## Install
```bash
cd my-site
php please starter-kit:install agebreakco-prog/studio-portfolio
npm install && npm run build
php artisan storage:link
php please make:user
```
Then visit `/` and the Control Panel at `/cp`.

## Customising
- Colours and fonts: edit the `@theme` block in `resources/css/site.css` (Tailwind 4).
- Navigation: Control Panel > Navigation > Main.
- Site name, contact details, social links: Control Panel > Globals > Site.
- Contact form: create a `contact` form in Control Panel > Forms (fields: name, email, message) and set mail in `config/statamic/forms.php`.
- Replace the placeholder images in `public/assets` (or the Assets container) with your own.

## Licence
Commercial single-site licence, see `LICENSE`. Screenshots in `screenshots/` are mockups, not live renders.
