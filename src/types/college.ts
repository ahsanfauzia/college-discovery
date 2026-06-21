export type CollegeType = "Government" | "Private";

export interface Fees {
  min: number;
  max: number;
  currency: "INR";
  period: "total" | "year";
}

export interface Course {
  name: string;
  duration: string;
  fees: number;
  seats: number;
}

export interface Placements {
  year: number;
  averagePackage: number;
  medianPackage: number;
  highestPackage: number;
  placementRate: number;
  topRecruiters: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  course: string;
  year: number;
  text: string;
}

export interface College {
  id: string;
  name: string;
  shortName: string;
  city: string;
  state: string;
  type: CollegeType;
  establishedYear: number;
  rating: number;
  reviewCount: number;
  fees: Fees;
  logo: string;
  tags: string[];
  overview: string;
  courses: Course[];
  placements: Placements;
  reviews: Review[];
}

export interface CollegeFilters {
  query: string;
  state: string | "All";
  type: CollegeType | "All";
  maxFees: number | null;
  minRating: number | null;
  sortBy: "rating" | "fees-asc" | "fees-desc" | "name";
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasMore: boolean;
}
