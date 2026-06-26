## 1. Product Overview
A dynamic real estate listing website with a simple admin panel to publish and manage Residential and Commercial properties.
The goal is to launch a clean, fast MVP that works well on Hostinger shared hosting (PHP/MySQL), then iterate.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Visitor | None | Browse properties, search/filter, view details, submit inquiry |
| Admin | Admin login | Create/edit/publish properties, upload images, manage inquiries |

### 2.2 Feature Module
1. **Home**: hero search, Residential/Commercial entry points, featured properties, trust section, contact CTA
2. **Properties (List/Search)**: Residential/Commercial tabs, filters, sorting, pagination
3. **Property Details**: full details, gallery, key facts, inquiry form
4. **About**: company overview, mission, coverage areas
5. **Services**: Residential, Commercial, Plot & Land (content page)
6. **Contact**: contact details + inquiry form
7. **Admin Login**: authentication for admin
8. **Admin Dashboard**: property CRUD, media upload, publish controls, inquiry list

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home | Hero search | Quick search by keyword/location; CTA buttons for Residential and Commercial |
| Home | Featured properties | Admin-marked “Featured” cards with price, location, area, configuration |
| Properties | Tabs | Switch between Residential and Commercial listing modes |
| Properties | Filters | Location, price range, configuration/type, area range, status (Ready/Under Construction), possession date (optional) |
| Properties | Sorting | Newest, Price (low→high), Price (high→low) |
| Properties | Pagination | Server-side pagination for SEO and performance |
| Property Details | Gallery | Multiple images; click to view larger |
| Property Details | Key facts | Location, price, carpet/built-up area, configuration, possession, RERA (optional), status |
| Property Details | Inquiry form | Name, mobile, email, message; saves to admin + optional email notification |
| About | Overview | Simple story, trust, operating areas |
| Services | Cards | Residential / Commercial / Plot & Land summaries |
| Contact | Contact form | Same as inquiry form; saves to admin |
| Admin | Property management | Create/edit/delete, upload images, set category (Residential/Commercial), publish/draft, featured toggle |
| Admin | Inquiry management | List inquiries, mark as contacted, basic notes (optional) |

## 3. Core Process
Visitor flow:
- Visitor lands on Home → searches or clicks Residential/Commercial → browses listings → opens a Property Details page → submits inquiry.

Admin flow:
- Admin logs in → creates a property → uploads images → saves as Draft → publishes when ready → optionally marks as Featured.

```mermaid
flowchart TD
  A["Visitor visits Home"] --> B["Search / Choose Residential or Commercial"]
  B --> C["Browse Properties List"]
  C --> D["Open Property Details"]
  D --> E["Submit Inquiry Form"]
  E --> F["Inquiry stored and visible in Admin"]
  G["Admin logs in"] --> H["Create/Edit Property"]
  H --> I["Upload Images"]
  I --> J["Save Draft or Publish"]
  J --> C
```

## 4. User Interface Design
### 4.1 Design Style
- Theme: clean and modern, with a “trusted advisor” feel (no chat widget in MVP)
- Layout: top navigation + strong hero + card-based listings
- Typography: 1 display font for headings + 1 readable font for body
- Colors: neutral base (off-white/charcoal) with one strong accent color for CTAs
- Buttons: rounded corners, solid primary CTA, subtle hover transitions
- Cards: consistent spacing, clear price + location hierarchy

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home | Hero | Search bar, Residential/Commercial tabs, large headline, subtle background pattern |
| Home | Featured | Grid of property cards with image, title, location, key stats |
| Properties | Filters | Left sidebar on desktop; collapsible drawer on mobile |
| Property Details | Gallery + facts | Large image gallery, sticky key facts panel (desktop) |
| Admin | Tables + forms | Simple CRUD UI, bulk actions, image upload preview |

### 4.3 Responsiveness
- Desktop-first layout with mobile-friendly filters and forms
- Touch-friendly controls, optimized images, lazy-loading for listing cards

## 5. Scope Notes (MVP)
- Included: Residential + Commercial only (no Career page, no Loan page)
- Excluded for now: user accounts for visitors, payments, broker chat, advanced CRM workflow
