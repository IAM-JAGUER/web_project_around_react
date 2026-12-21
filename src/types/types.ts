import type { ReactNode } from 'react';

export type PopupConfig = {
  title?: string;
  children: ReactNode;
};

export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}
