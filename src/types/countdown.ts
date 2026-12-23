export type Countdown = {
  id: string;
  title: string;
  targetDate: string; // ISO 8601
  createdAt: string;
  updatedAt: string;
};

export type CountdownInput = Pick<Countdown, "title" | "targetDate">;
