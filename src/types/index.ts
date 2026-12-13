export type UserRole = "customer" | "owner" | "admin";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  role: UserRole;
  joinedDate: string;
  status: "Active" | "Suspended";
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  category: "Waterfall" | "Viewpoint" | "Wildlife" | "Heritage" | "Plantation";
  bestTime: string;
  distanceFromMadikeri: string;
  entryFee: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface Homestay {
  id: string;
  name: string;
  tagline: string;
  location: string;
  ownerId: string;
  ownerName: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  maxGuests: number;
  bedrooms: number;
  propertyType: "Heritage Bungalow" | "Coffee Estate Villa" | "Forest Cottage" | "Riverside Retreat";
  facilities: string[];
  description: string;
  images: string[];
  featured?: boolean;
  status: "Approved" | "Pending";
}

export type BookingStatus = "Confirmed" | "Pending" | "Cancelled" | "Completed";

export interface Booking {
  id: string;
  homestayId: string;
  homestayName: string;
  homestayLocation: string;
  homestayImage: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  ownerId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  totalAmount: number;
  status: BookingStatus;
  paymentStatus: "Paid" | "Pending" | "Refunded";
  createdAt: string;
}

export interface OwnerSummary {
  id: string;
  name: string;
  email: string;
  estateName: string;
  location: string;
  propertiesCount: number;
  totalEarnings: number;
  status: "Verified" | "Pending";
}

