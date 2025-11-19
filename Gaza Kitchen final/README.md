# Gaza Kitchen Website

A simple static website for **Gaza Kitchen**, a local restaurant serving the Freedom Park community. The site provides information about the restaurant, its services, and latest updates. It includes navigation to different sections such as **Home**, **About Us**, **Menu**, **Reservations**, **Contact Us** AND **Gallery**.

gaza-kitchen/
├── home.html
├── about.html
├── menu.html
├── reservations.html
├── contact.html
├── gallery.html            <-- NEW: Interactive Photo Gallery Page (Part 3)
├── style.css               <-- Unified Stylesheet for all pages
├── script.js               <-- Unified JavaScript for all interactivity
└── images/
├── images/
│   ├── logo.jfif
│   ├── outside.jpg
│   ├── chef.jpg
│   ├── crew.jpg
│   ├── gazavideo.jpg
│
│   ├── break1.jfif     # Hotdog & chips
│   ├── break2.jfif     # Sliders
│   ├── break3.jfif     # Granola with bananas
│   ├── break4.jfif     # Porridge
│
│   ├── meal1.jfif      # Beef Stew & Pap
│   ├── meal2.jfif
│   ├── meal3.jfif
│   ├── meal4.jfif
│   ├── meal5.jfif
│   ├── meal6.jfif
│   ├── meal7.jfif
│
│   ├── drink1.jfif     # Black Coffee
│   ├── drink2.jfif     # Coke 330ml
│   ├── drink3.jfif     # 500ml Coke
│   ├── drink4.jfif     # 2L Coke
│   ├── drink5.jfif     # Cocktails
│   ├── drink6.jfif     # Rhodes Juice

## Features

- **Home Page**
  - Welcome message with restaurant logo
  - **NEW:** Embedded Video showcasing the kitchen/ambiance (Part 3, 2.1)
  - Today's specials with images and prices
  - Link to the full menu

- **About Us Page**
  - Restaurant background and owner information
  - **NEW:** Interactive Accordion/Tabs for FAQs or Mission Statement (Part 3, 2.1)

- **Menu Page**
  - Horizontally styled categories (Breakfast, Main Meals, Drinks)
  - Each item includes an image, description, and price

- **Reservations Page**
  - Section for customers to book a table (form structure is present)

- **Contact Page**
  - Includes phone number, location, and a Facebook link

- **Gallery Page**
  - **NEW:** Interactive Photo Gallery with **Lightbox functionality** (Part 3, 2.1)
  - Allows seamless **browsing** (Next/Previous buttons) through the image collection.

- **Global Features**
  - **NEW:** Dynamic Date and Time displayed in the footer (Part 3, 2.2)

---

## Technologies Used

- HTML5  
- CSS3 (external stylesheet)  
- **JavaScript (DOM Manipulation & Interactivity)**  
- Responsive layout with media queries  (Part 3, 3.1)
- Flexbox and CSS Grid for modern layouts  
- Google Fonts (`Open Sans` & `Playfair Display`)

---

## History of Changes

### Changes Made from Part 1 to Part 2

| Section | Part 1 | Part 2 Improvements |
|--------|--------|-------------------------|
| **HTML & CSS Structure** | CSS was inline or inside `<style>` tag. | Moved to an **external CSS file** (`stylehome.css`) for cleaner code management. |
| **Fonts** | Used default fonts (Arial). | Integrated **Google Fonts**: `'Playfair Display'` for headings and `'Open Sans'` for body. |
| **Colors** | Basic browser styles. | Introduced a **warm color palette** with cream and red tones for branding. |
| **Navigation Bar** | Static and basic. | Implemented **Flexbox layout** and **responsive hamburger menu** for mobile screens. |
| **Home Page** | Welcome text only. | Added "Today’s Specials", dish images, prices, and a **link to full menu**. |
| **Menu Page** | Simple vertical list. | Organized into categories with **horizontal Flexbox layout**. Each item has image + name + price. |
| **Specials Section** | Not included. | Added a new section for featured meals with styling and links. |
| **Footer** | Plain copyright. | Enhanced with brand tagline, Facebook link, and better styling. |
| **Image Assets** | Few or missing. | Added a complete image set: logo, crew, meals, drinks, chef, and promo video cover. |
| **Responsiveness** | Desktop-only. | Made responsive using **media queries**, so it works on mobile & tablets. |

### Changes Made from Part 2 to Part 3 (Final Phase)

| Section | Part 2 Status | Part 3 Implementation (Requirements Met) |
|--------|--------|-------------------------|
| **File Structure** | Multiple CSS/JS files (e.g., `stylehome.css`). | **Unified to single files** (`style.css` and `script.js`) for global consistency. |
| **Gallery Page** | Not included (Future Improvement). | **Added `gallery.html`** with a grid layout and **Lightbox (2.1)** for interactive viewing, including the image **browsing fix**. |
| **Interactivity** | Basic JS planned (Future Improvement). | Integrated **Accordion/Tabs (2.1)** on About page and **Video (2.1)** on Home page. |
| **Dynamic Content**| Static footer. | Implemented **Dynamic Date/Time (2.2)** in the footer across all pages via `script.js`. |
| **SEO & Standards**| Basic responsive features. | Enhanced **SEO (3.1)** with detailed `<meta>` tags and improved image `alt` texts. Finalized **Mobile-Friendly (3.1)** adjustments for all new components. |

---

## Future Improvements

- Add a functional **reservation form** with validation.
- Implement server-side logic for form submission.
- Host online using GitHub Pages or Netlify.

---

## Author
George Kinsman MatshebeLe
ST10477632
**© 2025 Gaza Kitchen**  
_"Home away from home"_  
All rights reserved.

## How to Run the Project

1. Clone the repository:

   ```bash
   git clone [https://github.com/gazakitchen/website.git](https://github.com/gazakitchen/website.git)
   ```
2. Navigate to the project folder.
3. Open `home.html` in your preferred web browser.

***


