export interface UserProfile {
  id: string;
  name: string;
  rating?: number;
  totalRatings?: number;
  description?: string;
  specialties?: string;
  clientStatus?: string;
  serviceArea?: string[];
  profileImage?: string;
  images?: string[];
  ongoingJobs?: number;
  completedJobs?: number;
  profileReached?: number;
  profileClicked?: number;
  jobRequested?: number;
  phone?: string;
  experience?: number;
  isContactLocked?: boolean;
  address?: {
    fullName?: string,
    email?: string,
    district?: string,
    thana?: string,
    occupation?: string,
    phone?: string,
    upazila?:string,
    postOffice?:string,
  }
}

export interface Review {
  id?: number;
  name?: string;
  time?: string;
  rating?: number;
  comment?: string;
  likes?: number;
  dislikes?: number;
}

export interface UserData {
  userType: "worker" | "client" | "guest" | "admin";
  profile?: UserProfile;
  reviews?: Review[];
  ratingDistribution?: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}