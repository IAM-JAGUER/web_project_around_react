import type { ReactNode } from 'react';

export interface ModalData {
  title?: string;
  children: ReactNode;
  contentClassName?: string;
}
