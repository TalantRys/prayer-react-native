export interface AuthSignInDto {
  /** User email */
  email: string;
  /** User password */
  password: string;
}

export interface Users {
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  id: number;
  email: string;
  name: string;
  token: string;
}

export interface AuthSignUpDto {
  /** User email */
  email: string;
  /** User name */
  name: string;
  /** User password */
  password: string;
}

export interface Columns {
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  id: number;
  title: string;
  description: string | null;
  userId: number;
}

export interface CursorDto {
  afterCursor: string;
  beforeCursor: string;
}

export interface FindColumnsResponseDto {
  data?: Columns[];
  cursor?: CursorDto;
}

export interface Desks {
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  id: number;
  name: string;
}

export interface FindDesksResponseDto {
  data?: Desks[];
  cursor?: CursorDto;
}

export interface ColumnsDto {
  title: string;
  description: string;
}

export interface PrayersDto {
  title: string;
  description: string;
}

export interface Prayers {
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  id: number;
  title: string;
  description: string;
  columnId: number;
  completesCount: number;
  subscribersCount: number;
  myPrayCount: number;
  otherPrayCount: number;
}

export interface CommentsDto {
  body: string;
}

export interface Comments {
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  id: number;
  body: string;
  prayerId: number;
  userId: number;
}

export interface FindCommentsResponseDto {
  data?: Comments[];
  cursor?: CursorDto;
}

export type LimitArgs = {
  limit?: number;
  afterCursor?: CursorDto['afterCursor'];
};
