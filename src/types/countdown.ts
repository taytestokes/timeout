export type Countdown = {
  id: string;
  title: string;
  targetDate: string; // ISO 8601
  createdAt: string;
  updatedAt: string;
  celebratedAt?: string; // ISO 8601, set when the user closes the celebration
  isPriority?: boolean;
};

export type CountdownInput = Pick<Countdown, "title" | "targetDate">;
