import { createContext } from 'react';
import type { CurrentUserContextType } from '../types/types.ts';

const CurrentUserContext = createContext<CurrentUserContextType>(
  {} as CurrentUserContextType,
);

export default CurrentUserContext;
