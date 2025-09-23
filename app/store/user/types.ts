type ProfessionItem = {
  name: string;
  rateMax: number;
  rateMin: number;
};

type ProfilePicItem = {
  url: string;
};

type User = {
  id: string;
  middleName: string;
  firstName: string;
  secondName: string;
  profilePic: ProfilePicItem[];
  phoneNumber: string;
  email: string;
  professions: ProfessionItem[];
  inn: string;
};

type UserResponse = {
  executerMe: User;
};

type UserState = {
  data: User | null;
  loading: boolean;
  error: string | null;
};

export type { User, UserState, UserResponse };
