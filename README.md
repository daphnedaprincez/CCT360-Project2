# VERA Communications — CCT360 Project 2 - Diep Anh (Daphne) Nguyen

An interactive, responsive 3-page website for **VERA Communications**, a fictional creative
communications studio. This project extends my Project 1 case study site (**Option A**) using
**Bootstrap 6** and **vanilla JavaScript**, based on my Figma blueprint.

- **Live site:** https://daphnedaprincez.github.io/CCT360-Project2/
- **Repository:** https://github.com/daphnedaprincez/CCT360-Project2.git

---

## Theme

VERA is a studio that helps brands find their voice through strategy,
campaigns and digital design. The site has a soft pastel palette (blush, lavender, peach and
lime) with dark ink text, so each service category has its own colour.
The case study page presents **Lào Cai High School for the Gifted**, a bilingual digital
campus project from my Project 1.

## Pages

| Page | Purpose |
|------|---------|
| `index.html` | Home: hero carousel and a filterable grid of 8 services rendered from `js/data.js` |
| `detail.html` | Case study: 12 sections from overview to impact, project facts sidebar and an FAQ |
| `contact.html` | Contact: saved services list and an enquiry form with validation |

All three pages share the same navbar (a drawer menu on phones, with the active page marked)
and the same footer.

## JavaScript features

1. **Dark mode toggle.** It switches `data-bs-theme` on `<html>`, updates the button text and
   `aria-pressed`, and remembers your choice with `localStorage`.
2. **Save services.** Each card has a Save button. The navbar badge shows how many services
   are saved, and the list appears on the contact page.
3. **Category filter.** The All / Strategy / Identity / Campaign / Digital buttons re-render
   the cards, and a screen-reader message announces how many services are shown.
4. **Read more.** It shows or hides extra overview text on the case study page and updates
   `aria-expanded`.
5. **Contact form.** It checks required fields, moves focus to the first invalid field, shows
   a success message, and has a live character counter (0 / 500) on the message box.

All events use `addEventListener` (no inline `onclick`), and every feature works with the
keyboard.

## Data

`js/data.js` holds an array of **8 service objects**. Each object has:

```js
{
  id: 1,
  title: "Brand Positioning",
  category: "Strategy",
  description: "Define what makes your brand matter, with research and a clear direction.",
  image: "asset/02-challenge.png",
  alt: "Slide listing the main challenges found in the school project",
  price: 2400,
  tagline: "Clarity."
}
```

The service cards are not hard-coded in the HTML. `js/main.js` builds them from this array.

## Bootstrap components

- **Navbar** with a **Drawer** menu on small screens
- **Carousel** (hero, 3 slides)
- **Accordion** (FAQ on the main page)
- **Cards** (services)
- **Buttons**, **Badge** and **Forms** (`form-field`, `form-control`, `check`)
- Grid classes: `row`, `g-*`, `col-12`, `md:col-*`, `lg:col-*`

## Custom layouts

- **CSS Grid:** the hero tiles on the home page and the "In numbers" box on the case study page
- **Flexbox:** the footer, the section heading with filter buttons, and the card action buttons

## Design

- Colours and spacing are stored as CSS variables in `css/style.css`, matching my Figma file.
- Bootstrap's primary colour tokens (`--bs-primary-*`) are overridden to use the VERA palette.
- Responsive layout was checked at **390px**, **768px** and **1200px** with no sideways scrolling.
- Figma blueprint: https://www.figma.com/design/3be4nTTl9Pwbf7z6fFmoDu/CCT360-Project?node-id=32-2&t=nrfVPW1i9QUDWoy2-1

## Accessibility

- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`, `aside` and `footer`
- One `h1` per page, with headings in order
- Alt text on every image, and a label for every form field
- Skip link, visible focus states and `aria-live` updates for the saved count and filter
- Colour contrast checked for text and form controls in both light and dark mode

## Folder structure

```
CCT360-Project2/
├── index.html
├── detail.html
├── contact.html
├── README.md
├── asset/          # case study slide images (00–12)
├── css/
│   ├── bootstrap.min.css
│   └── style.css
└── js/
    ├── bootstrap.bundle.min.js
    ├── data.js
    └── main.js
```

## Image credits

All images in the `asset/` folder are slides from my own Project 1 case study, which I
designed in Figma. There are no stock photos or third-party images.

## Built with

- HTML, CSS and JavaScript
- Bootstrap 6
- Figma

---

CCT360 student project - Daphne Nguyen.