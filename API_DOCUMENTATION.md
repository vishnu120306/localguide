# API Documentation - Local Tourism Guide

This document outlines the available API endpoints for the Local Tourism Guide application.

## Base URL
`http://localhost:3000/api`

## Public Endpoints

### 1. Attractions
Fetch a list of local attractions.
- **URL**: `/attractions`
- **Method**: `GET`
- **Query Parameters**:
  - `category` (optional): Filter by category (e.g., 'Nature', 'Historical Monument')
  - `city` (optional): Filter by city
  - `limit` (optional): Number of items per page (default: 10)
  - `page` (optional): Page number (default: 1)
- **Response**:
  ```json
  {
    "attractions": [...],
    "pagination": { "total": 9, "page": 1, "limit": 10, "pages": 1 }
  }
  ```

### 2. Events
Fetch upcoming events and festivals.
- **URL**: `/events`
- **Method**: `GET`
- **Query Parameters**:
  - `category` (optional): Filter by category
  - `limit` (optional): default 10
- **Response**:
  ```json
  {
    "events": [...],
    "pagination": { ... }
  }
  ```

### 3. Guides
Fetch a list of available local guides.
- **URL**: `/guides`
- **Method**: `GET`
- **Query Parameters**:
  - `expertise` (optional): Area of expertise
  - `language` (optional): Preferred language
  - `city` (optional): Filter by location
- **Response**:
  ```json
  {
    "guides": [...],
    "pagination": { ... }
  }
  ```

### 4. Transport
Fetch public transportation options.
- **URL**: `/transport`
- **Method**: `GET`
- **Query Parameters**:
  - `type` (optional): 'Bus', 'Train', 'Ferry', etc.
  - `city` (optional): Filter by city
- **Response**:
  ```json
  {
    "transports": [...],
    "pagination": { ... }
  }
  ```

## Protected Endpoints (Requires Authentication)

### 5. Bookings
Create or fetch user bookings.
- **URL**: `/bookings`
- **Methods**:
  - `GET`: Fetch bookings for the logged-in user or guide.
  - `POST`: Create a new booking.
- **POST Body**:
  ```json
  {
    "itemId": "string",
    "itemType": "Event | SampleTrip",
    "date": "2026-04-15",
    "guests": 2,
    "totalAmount": 500
  }
  ```

  }
  ```

### 6. Itineraries
Fetch sample travel itineraries.
- **URL**: `/itineraries`
- **Method**: `GET`
- **Response**:
  ```json
  [
    {
      "title": "Munnar Retreat",
      "days": [...],
      ...
    }
  ]
  ```

### 7. Reviews
Fetch or submit reviews for attractions/guides.
- **URL**: `/reviews`
- **Methods**:
  - `GET`: Fetch reviews for a specific item (`targetId` param).
  - `POST`: Submit a new review (Auth required).
- **Query Parameters (GET)**:
  - `targetId`: ID of the attraction or guide.
- **POST Body**:
  ```json
  {
    "targetId": "string",
    "targetType": "Attraction | Guide",
    "rating": 5,
    "comment": "string"
  }
  ```

## Authentication
Authentication is handled via **NextAuth.js**. Most write operations and personal data retrieval require a valid session.
