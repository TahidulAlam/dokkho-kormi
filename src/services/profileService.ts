import { UserData } from "../types/profile";

const mockData: Record<string, UserData & { userType: string }> = {
  user1: {
    userType: "client",
    profile: {
      id: "user1",
      name: "মোঃ জাকির হোসেন",
      rating: 4.5,
       experience: 1,
      totalRatings: 4280,
      clientStatus:"Top Rated",
      serviceArea:["মিরপুর", "বাড্ডা"," শ্যামলী", "কল্যানপুর","খিলখেত", "বনানী", "গুলশান", "উত্তরা", "ধানমন্ডি"],
      description:
        "আমি একজন পেশাদার বাবুর্চী। আমার রেস্তোরাঁ অনেক পুরাতন। এখানে অনেক ধরনের খাবার পাওয়া যায়। আমাদের এখানে সব ধরনের দেশি-বিদেশি খাবার পাওয়া যায়। আপনারা আমাদের কাছে এসে বিভিন্ন ধরনের খাবার খেতে পারেন।",
      specialties: "বিরিয়ানি, ভাত, নান্না, আমেরিকান খাবার, দেশি",
      profileImage: "/images/profileImage/profileImg.png",
      images: [
        "/images/profileImage/foodImages/image1.png",
        "/images/profileImage/foodImages/image2.png",
        "/images/profileImage/foodImages/image3.png",
        "/images/profileImage/foodImages/image3.png",
        "/images/profileImage/foodImages/image3.png",
        "/images/profileImage/foodImages/image3.png",
        "/images/profileImage/foodImages/image3.png",
      ],
      address: {
        fullName: "মোঃ জাকির হোসেন",
        occupation: "পেশাদার বাবুর্চি",
        email: "dokkhokormi@gmail.com",
        phone: "+৮৮০১১১২২২০০০",
        district: "ঢাকা",
        upazila: "ঢাকা দক্ষিণ",
        thana: "মোহাম্মদপুর",
        postOffice: "মোহাম্মদপুর",
      },
      ongoingJobs: 3,
      completedJobs: 127,
      profileReached: 1500,
      profileClicked: 200,
      jobRequested: 30,
      phone: "01712345678",
      isContactLocked: true,
    },
    reviews: [
      {
        id: 1,
        name: "তিয়াস আহমেদ",
        time: "৩ ঘন্টা আগে",
        rating: 5,
        comment:
          "খাবারের স্বাদ অনেক ভাল। সব ধরনের খাবারই খুব সুস্বাদু। পরিবেশ পরিচ্ছন্ন।",
        likes: 25,
        dislikes: 10,
      },
      {
        id: 2,
        name: "রহিম উদ্দিন",
        time: "৫ ঘন্টা আগে",
        rating: 4,
        comment: "ভালো খাবার কিন্তু দামটা একটু বেশি মনে হয়েছে।",
        likes: 15,
        dislikes: 5,
      },
    ],
    ratingDistribution: {
      5: 318,
      4: 78,
      3: 31,
      2: 15,
      1: 8,
    },
  },
  user2: {
    userType: "worker",
    profile: {
      id: "user2",
      name: "মোঃ জাকির হোসেন",
      rating: 4.2,
       experience: 2,
      totalRatings: 2150,
      description:
        "আমরা বিশেষভাবে ইভেন্ট ক্যাটারিং এ দক্ষ। বিয়ে, জন্মদিন এবং কর্পোরেট ইভেন্টের জন্য সেরা খাবার সরবরাহ করি।",
      specialties: "ইভেন্ট ক্যাটারিং, বিয়ের খাবার, পার্টি স্পেশাল",
      profileImage: "/images/profileImage/profileImg.png",
      images: [
        "/images/profileImage/foodImages/image1.png",
        "/images/profileImage/foodImages/image1.png",
        "/images/profileImage/foodImages/image1.png",
        "/images/profileImage/foodImages/image1.png",
        "/images/profileImage/foodImages/image1.png",
        "/images/profileImage/foodImages/image1.png",
        "/images/profileImage/foodImages/image1.png",
      ],
      ongoingJobs: 8,
      completedJobs: 245,
      profileReached: 15000,
      profileClicked: 1200,
      jobRequested: 1,
      phone: "01898765432",
      isContactLocked: true,
      address: {
        fullName: "মোঃ জাকির হোসেন",
        occupation: "পেশাদার বাবুর্চি",
        email: "dokkhokormi@gmail.com",
        phone: "+৮৮০১১১২২২০০০",
        district: "ঢাকা",
        upazila: "ঢাকা দক্ষিণ",
        thana: "মোহাম্মদপুর",
        postOffice: "মোহাম্মদপুর",
      },
    },
    reviews: [
      {
        id: 1,
        name: "ফাতিমা খাতুন",
        time: "২ দিন আগে",
        rating: 5,
        comment: "আমার বিয়েতে তাদের খাবার দারুণ ছিল। সবাই প্রশংসা করেছে।",
        likes: 42,
        dislikes: 3,
      },
    ],
    ratingDistribution: {
      5: 180,
      4: 120,
      3: 45,
      2: 15,
      1: 5,
    },
  },
};

export const getUserData = async (
  userId: string
): Promise<UserData & { userType: string }> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const userData = mockData[userId];
  if (!userData) {
    throw new Error("User not found");
  }

  return userData;
};
