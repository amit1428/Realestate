## 1. Architecture Design
```mermaid
flowchart LR
  A["Browser (Visitor/Admin)"] --> B["Frontend (Inertia + React + Tailwind)"]
  B --> C["Backend (Laravel PHP)"]
  C --> D["MySQL Database"]
  C --> E["File Storage (Local / public storage symlink)"]
```

## 2. Technology Description
- Hosting target: Hostinger shared hosting (PHP/MySQL)
- Backend: Laravel (PHP) with standard MVC + form requests + policies (as needed)
- Frontend: Inertia.js + React + Tailwind CSS (built via Vite)
- Authentication: Laravel Breeze (admin login), session-based auth
- Database: MySQL (Hostinger managed MySQL)
- File uploads: Laravel filesystem (public disk), image processing optional later

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home |
| /properties | Properties list (supports query params for filters) |
| /properties/residential | Residential list shortcut |
| /properties/commercial | Commercial list shortcut |
| /properties/{slug} | Property details |
| /about | About |
| /services | Services |
| /contact | Contact |
| /admin/login | Admin login |
| /admin | Admin dashboard |
| /admin/properties | Admin properties CRUD |
| /admin/inquiries | Admin inquiry list |

## 4. API Definitions
Backend uses server-rendered routes via Inertia (no public REST API required for MVP).

Internal request/response shapes (TypeScript-level, conceptual):

```ts
export type PropertyCategory = "residential" | "commercial";

export type PropertyStatus = "draft" | "published";

export type Property = {
  id: number;
  title: string;
  slug: string;
  category: PropertyCategory;
  city: string;
  locality: string;
  address?: string;
  price?: number;
  price_label?: string;
  configuration?: string;
  area_sqft?: number;
  possession_date?: string;
  rera_number?: string;
  featured: boolean;
  status: PropertyStatus;
  cover_image_url?: string;
  gallery_image_urls: string[];
  description?: string;
  created_at: string;
  updated_at: string;
};

export type Inquiry = {
  id: number;
  name: string;
  mobile: string;
  email: string;
  message?: string;
  property_id?: number;
  source_path: string;
  created_at: string;
};
```

## 5. Server Architecture Diagram
```mermaid
flowchart TD
  R["Route"] --> C["Controller"]
  C --> V["Inertia View Model / Props Builder"]
  C --> S["Service (optional)"]
  S --> REPO["Eloquent Models"]
  REPO --> DB["MySQL"]
  C --> FS["Filesystem (public disk)"]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
  PROPERTIES ||--o{ PROPERTY_IMAGES : "has"
  PROPERTIES ||--o{ INQUIRIES : "receives"

  PROPERTIES {
    BIGINT id PK
    VARCHAR title
    VARCHAR slug
    VARCHAR category
    VARCHAR city
    VARCHAR locality
    VARCHAR address
    DECIMAL price
    VARCHAR price_label
    VARCHAR configuration
    INT area_sqft
    DATE possession_date
    VARCHAR rera_number
    BOOLEAN featured
    VARCHAR status
    TEXT description
    TIMESTAMP created_at
    TIMESTAMP updated_at
  }

  PROPERTY_IMAGES {
    BIGINT id PK
    BIGINT property_id FK
    VARCHAR path
    BOOLEAN is_cover
    INT sort_order
    TIMESTAMP created_at
  }

  INQUIRIES {
    BIGINT id PK
    BIGINT property_id FK
    VARCHAR name
    VARCHAR mobile
    VARCHAR email
    TEXT message
    VARCHAR source_path
    TIMESTAMP created_at
  }
```

### 6.2 Data Definition Language
Migrations will be implemented via Laravel migrations (not raw SQL in repo for MVP).
Key indexes to include:
- properties.slug (unique)
- properties.category, properties.status, properties.featured
- inquiries.property_id, inquiries.created_at
