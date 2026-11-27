export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type ExternalApiResponse =
  | { success: true; data: Post[] }
  | { success: false; message: string };
