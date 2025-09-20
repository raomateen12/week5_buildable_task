export interface User {
  id: number;
  name: string;
  role: string;
  email: string;
  avatar: string;
}

export const users: User[] = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Frontend Developer",
    email: "alice.johnson@company.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b601?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "Backend Developer",
    email: "bob.smith@company.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Carol Davis",
    role: "UI/UX Designer",
    email: "carol.davis@company.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "David Wilson",
    role: "DevOps Engineer",
    email: "david.wilson@company.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "Emma Brown",
    role: "Product Manager",
    email: "emma.brown@company.com",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 6,
    name: "Frank Miller",
    role: "QA Engineer",
    email: "frank.miller@company.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 7,
    name: "Grace Lee",
    role: "Data Scientist",
    email: "grace.lee@company.com",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 8,
    name: "Henry Taylor",
    role: "Full Stack Developer",
    email: "henry.taylor@company.com",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
  }
];
