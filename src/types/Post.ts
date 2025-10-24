// src/types/Post.ts

export type Category = 'Công nghệ' | 'Du lịch' | 'Ẩm thực' | 'Đời sống' | 'Khác';

export interface Post {
  id: string; 
  title: string;
  author: string;
  thumbnailUrl: string;
  content: string;
  category: string;
  publishedDate: string; // Định dạng 'YYYY-MM-DD'
}
// Xuất rỗng để đảm bảo file được coi là module
export {};