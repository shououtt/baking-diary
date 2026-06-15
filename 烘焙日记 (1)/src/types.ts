export interface Recipe {
  id: string;
  title: string;
  difficulty: "简单" | "中等难度" | "专家级" | "新苗" | "进阶" | "困难";
  time: string;
  intro: string;
  description?: string;
  ingredients: { name: string; amount: string; checked?: boolean }[];
  steps: { stepNumber: number; title: string; content: string; image?: string }[];
  image: string;
  liked: boolean;
  likesCount: string;
  category: "蛋糕" | "面包" | "饼干";
  rating?: string;
  calories?: string;
}

export interface Post {
  id: string;
  userAvatar: string;
  username: string;
  timeAgo: string;
  content: string;
  images: string[];
  tags: string[];
  likes: number;
  commentsCount: number;
  likedByByMe?: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  iconName: string;
  totalProgress: number;
  currentProgress: number;
  unlocked: boolean;
  iconBgColor: string;
  category?: string;
  xpReward?: string;
}

export interface UserProfile {
  avatar: string;
  nickname: string;
  bio: string;
  level: "新手小苗" | "资深面点师" | "烘焙大师";
  publicProfile: boolean;
  notifications: boolean;
}
