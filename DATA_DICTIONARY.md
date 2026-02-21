# EventDoor Data Dictionary

This document provides a detailed description of the data models used in the EventDoor application.

## Table of Contents
1. [User Model](#user-model)
2. [Vendor Model](#vendor-model)
3. [Event Model](#event-model)

---

## User Model
The User model stores authentication and profile information for all registered users (both clients and vendors).

| Field Name | Data Type | Required | Unique | Default | Description |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `name` | String | Yes | No | - | Full name of the user. |
| `email` | String | Yes | Yes | - | Email address used for login and notifications. |
| `password` | String | Yes | No | - | Hashed password for authentication. |
| `role` | String | No | No | `'user'` | The role of the user. Values: `user` (Client) or `vendor`. |
| `createdAt` | Date | No | No | `Date.now` | The timestamp when the account was created. |

---

## Vendor Model
The Vendor model stores business details for service providers listed on the platform.

| Field Name | Data Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `user` | ObjectId | Yes | - | Reference to the `User` model (The account that owns this profile). |
| `name` | String | Yes | - | Business name of the vendor. |
| `type` | String | Yes | - | Category of service provided. (See [Vendor Types](#vendor-types)) |
| `city` | String | Yes | - | City where the vendor is located or provides services. |
| `experience` | Number | Yes | - | Number of years the vendor has been in business. |
| `rating` | Number | No | `4.5` | Average rating of the vendor based on reviews. |
| `reviews` | Number | No | `0` | Total number of reviews received. |
| `photo` | String | Yes | (Unsplash URL) | Primary profile photo URL for the vendor. |
| `description` | String | Yes | - | Detailed description of services offered. |
| `priceLevel` | String | No | `'Standard'` | Pricing category. Values: `Economy`, `Standard`, `Premium`, `Luxury`. |
| `events` | [String] | No | `['Wedding', ...]` | List of event types the vendor specializes in. |
| `capacity` | Number | No | `1000` | Maximum guest capacity (primarily for Venues). |
| `email` | String | Yes | - | Business contact email. |
| `phone` | String | Yes | - | Business contact phone number. |
| `availability`| String | No | (3 months) | Short text describing current availability status. |
| `gallery` | [String] | No | `[]` | Array of URLs for additional portfolio images. |
| `createdAt` | Date | No | `Date.now` | The timestamp when the vendor profile was created. |

### Vendor Types
The `type` field must be one of the following values:
- `Venue`
- `Catering & Food Services`
- `Lighting & Sound`
- `Music & Entertainment`
- `Audio-Visual & LED Screens`
- `Décor & Theming`
- `Photography & Videography`
- `Bridal & Groom Services`

### Event Types (Commonly Used)
While the `events` field is an array of strings, the following are common predefined types:
- `Wedding`
- `Reception`
- `Engagement`
- `Mehndi / Sangeet`
- `Birthday Party`
- `Anniversary Celebration`
- `Corporate Event`
- `Product Launch`
- `Conference`
- `Exhibition`
- `Concert / Live Show`
- `DJ Night`
- `Religious Event (Katha / Pooja)`
- `Opening Ceremony`

---

## Event Model
The Event model stores details about a specific occasion created by a user. A single user can have multiple events, and each event can have multiple vendor bookings.

| Field Name | Data Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `user` | ObjectId | Yes | - | Reference to the `User` who created the event. |
| `title` | String | Yes | - | Name of the event (e.g., "Sarah's Wedding"). |
| `type` | String | Yes | - | Category of event (Wedding, Corporate, etc.). |
| `date` | Date | Yes | - | The scheduled date of the event. |
| `location` | String | Yes | - | Venue address or city for the event. |
| `budget` | Number | No | - | Estimated total budget for the event. |
| `status` | String | No | `'Planning'`| Current state: `Planning`, `In Progress`, `Completed`. |
