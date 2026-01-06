import { EventCategory } from "../types/categories"

// src/models/EventModel.ts
export interface EventModel {
    "id": string
    "title": string
    "description": string
    "category": EventCategory
    "date": string
    "time": string
    "location": string
    "price": number
    "currency": string
    "image": string
    "organizer": string
    "availableSeats": number
}
