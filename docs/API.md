# Varshini Farm House - API Documentation

Base URL: `http://localhost:5000` (development) or your production URL

## Authentication

Protected endpoints require a Bearer token from Clerk authentication.

```http
Authorization: Bearer <clerk-session-token>
```

---

## Public Endpoints

### Services

#### List All Services

```http
GET /api/services
```

**Response:**
```json
{
  "services": [
    {
      "id": "uuid",
      "title": "Farm Stays",
      "slug": "farm-stays",
      "description": "Experience the tranquility...",
      "features": ["Feature 1", "Feature 2"],
      "image_url": "https://...",
      "display_order": 1,
      "is_active": true
    }
  ]
}
```

#### Get Service by Slug

```http
GET /api/services/:slug
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| slug | string | Service URL slug (e.g., "farm-stays") |

**Response:**
```json
{
  "service": {
    "id": "uuid",
    "title": "Farm Stays",
    "slug": "farm-stays",
    "description": "...",
    "features": ["..."],
    "image_url": "...",
    "display_order": 1,
    "is_active": true
  }
}
```

---

### Gallery

#### List Gallery Images

```http
GET /api/gallery
GET /api/gallery?category=property
```

**Query Parameters:**
| Name | Type | Description |
|------|------|-------------|
| category | string | Filter by category: `property` or `experience` |

**Response:**
```json
{
  "images": [
    {
      "id": "uuid",
      "image_url": "https://...",
      "alt_text": "Farm landscape",
      "category": "property",
      "display_order": 1
    }
  ]
}
```

---

### Inquiries

#### Submit Inquiry

```http
POST /api/inquiries
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 98765 43210",
  "service_type": "stay",
  "preferred_dates": "Dec 20-22, 2024",
  "guests": 4,
  "message": "Looking for a peaceful weekend getaway..."
}
```

**Validation:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| name | string | Yes | 2-100 characters |
| email | string | Yes | Valid email |
| phone | string | No | |
| service_type | string | Yes | `stay`, `event`, `tour`, `produce`, or `general` |
| preferred_dates | string | No | |
| guests | number | No | Positive integer |
| message | string | Yes | 10-2000 characters |

**Response:**
```json
{
  "message": "Inquiry submitted successfully",
  "inquiry": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "status": "new",
    "created_at": "2024-01-15T10:00:00Z"
  }
}
```

---

## Protected Endpoints (Admin Only)

All protected endpoints require the `Authorization` header.

### Inquiries Management

#### List All Inquiries

```http
GET /api/inquiries
Authorization: Bearer <token>
```

**Response:**
```json
{
  "inquiries": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+91 98765 43210",
      "service_type": "stay",
      "preferred_dates": "Dec 20-22, 2024",
      "guests": 4,
      "message": "Looking for...",
      "status": "new",
      "created_at": "2024-01-15T10:00:00Z",
      "updated_at": "2024-01-15T10:00:00Z"
    }
  ]
}
```

#### Get Single Inquiry

```http
GET /api/inquiries/:id
Authorization: Bearer <token>
```

#### Update Inquiry Status

```http
PATCH /api/inquiries/:id/status
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "contacted"
}
```

**Valid Statuses:** `new`, `contacted`, `confirmed`, `closed`

#### Delete Inquiry

```http
DELETE /api/inquiries/:id
Authorization: Bearer <token>
```

---

### Services Management

#### Create Service

```http
POST /api/services
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New Service",
  "slug": "new-service",
  "description": "Service description...",
  "features": ["Feature 1", "Feature 2"],
  "image_url": "https://...",
  "display_order": 5,
  "is_active": true
}
```

#### Update Service

```http
PUT /api/services/:id
Authorization: Bearer <token>
Content-Type: application/json
```

#### Delete Service

```http
DELETE /api/services/:id
Authorization: Bearer <token>
```

---

### Gallery Management

#### Add Image

```http
POST /api/gallery
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "image_url": "https://...",
  "alt_text": "Description of image",
  "category": "property",
  "display_order": 10
}
```

#### Update Image

```http
PUT /api/gallery/:id
Authorization: Bearer <token>
Content-Type: application/json
```

#### Delete Image

```http
DELETE /api/gallery/:id
Authorization: Bearer <token>
```

---

### Dashboard Stats

#### Get Dashboard Statistics

```http
GET /api/stats/dashboard
Authorization: Bearer <token>
```

**Response:**
```json
{
  "stats": {
    "totalInquiries": 24,
    "newThisWeek": 8,
    "pendingResponse": 5,
    "thisMonth": 15
  },
  "recentInquiries": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "service_type": "stay",
      "status": "new",
      "created_at": "2024-01-15T10:00:00Z"
    }
  ]
}
```

---

## Error Responses

### Validation Error (400)

```json
{
  "error": "Validation failed",
  "code": "VALIDATION_ERROR",
  "details": [
    {
      "path": ["email"],
      "message": "Invalid email address"
    }
  ]
}
```

### Unauthorized (401)

```json
{
  "error": "Unauthorized",
  "code": "UNAUTHORIZED"
}
```

### Not Found (404)

```json
{
  "error": "Inquiry not found",
  "code": "NOT_FOUND"
}
```

### Rate Limited (429)

```json
{
  "error": "Too many requests, please try again later."
}
```

### Server Error (500)

```json
{
  "error": "Something went wrong",
  "code": "INTERNAL_ERROR"
}
```

---

## Rate Limiting

- 100 requests per 15 minutes per IP
- Applies to all `/api/*` routes

---

## Health Check

```http
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:00:00.000Z"
}
```
