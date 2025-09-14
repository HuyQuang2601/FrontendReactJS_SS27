export interface IToDoTask {
  id: number;
  title: string;
  description: string;
}

export const tasks: IToDoTask[] = [
  {
    id: 1,
    title: "Học React Router",
    description: "Làm quen với Dinamic Router và useNavigate",
  },
  {
    id: 2,
    title: "Ôn tập Tailwind",
    description: "Thực hành tạo UI cơ bản bằng Tailwind CSS",
  },
  {
    id: 3,
    title: "Hoan thanh BTVN",
    description: "Học cách đẩy code lên Github và nộp link",
  },
];