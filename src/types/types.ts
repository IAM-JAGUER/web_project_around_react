import type { ReactNode } from 'react';

export interface UserData {
  _id: string;
  name: string;
  about: string;
  avatar: string;
}

export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export type UserFormData = {
  name: string;
  about: string;
};

export type AvatarFormData = {
  avatar: string;
};

export type CardFormData = {
  name: string;
  link: string;
};

export interface CurrentUserContextType {
  currentUser: UserData | null;
  handleUpdateUser: (data: UserFormData) => Promise<void>;
  handleUpdateAvatar: (data: AvatarFormData) => Promise<void>;
  handleAddPlaceSubmit: (data: CardFormData) => Promise<void>;
}

export type PopupConfig = {
  title?: string;
  children: ReactNode;
  contentClassName?: string;
};
