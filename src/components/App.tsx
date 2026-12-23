import { useEffect, useState } from 'react';
import api from '../utils/api.ts';
import CurrentUserContext from '../contexts/CurrentUserContext.tsx';
import type {
  AvatarFormData,
  CardData,
  CardFormData,
  PopupConfig,
  UserData,
  UserFormData,
} from '../types/types.ts';
import Header from './Header/Header.tsx';
import Main from './Main/Main.tsx';
import Footer from './footer/Footer.tsx';

export default function App(): React.JSX.Element {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [popup, setPopup] = useState<PopupConfig | null>(null);

  useEffect(() => {
    const loadInitialData = async (): Promise<void> => {
      try {
        const [userData, initialCards] = await Promise.all([
          api.getUserInfo(),
          api.getInitialCards(),
        ]);

        setCurrentUser(userData);
        setCards(initialCards);
      } catch (error) {
        console.error(error);
      }
    };

    void loadInitialData();
  }, []);

  const handleOpenPopup = (popupConfig: PopupConfig): void => {
    setPopup(popupConfig);
  };

  const handleClosePopup = (): void => {
    setPopup(null);
  };

  const handleCardLike = async (card: CardData): Promise<void> => {
    try {
      const apiCall = card.isLiked
        ? api.removeLike(card._id)
        : api.addLike(card._id);
      const newCard = await apiCall;

      setCards((state) =>
        state.map((item) => (item._id === card._id ? newCard : item)),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleCardDelete = async (card: CardData): Promise<void> => {
    try {
      await api.deleteCard(card._id);
      setCards((state) => state.filter((item) => item._id !== card._id));
      setPopup(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateUser = async (data: UserFormData): Promise<void> => {
    try {
      const updatedUser = await api.updateUserInfo(data);
      setCurrentUser(updatedUser);
      setPopup(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateAvatar = async (data: AvatarFormData): Promise<void> => {
    try {
      const updatedUser = await api.updateAvatar(data);
      setCurrentUser(updatedUser);
      setPopup(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddPlaceSubmit = async (data: CardFormData): Promise<void> => {
    try {
      const newCard = await api.addCard(data);
      setCards((state) => [newCard, ...state]);
      setPopup(null);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        handleUpdateUser,
        handleUpdateAvatar,
        handleAddPlaceSubmit,
      }}
    >
      <div className='page__content'>
        <Header />
        <Main
          cards={cards}
          popup={popup}
          handleOpenPopup={handleOpenPopup}
          handleClosePopup={handleClosePopup}
          handleCardLike={handleCardLike}
          handleCardDelete={handleCardDelete}
        />
        <Footer />
      </div>
    </CurrentUserContext.Provider>
  );
}
