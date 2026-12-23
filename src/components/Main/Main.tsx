import { useContext } from 'react';
import type {
  CardData,
  PopupConfig,
} from '../../types/types.ts';
import CurrentUserContext from '../../contexts/CurrentUserContext.tsx';
import editIcon from '../../images/edit-icon.svg';
import Card from './components/card/Card.tsx';
import Popup from './components/popup/Popup.tsx';
import EditAvatar from './components/popup/EditAvatar/EditAvatar.tsx';
import EditProfile from './components/popup/EditProfile/EditProfile.tsx';
import NewCard from './components/popup/NewCard/NewCard.tsx';

type MainProps = {
  cards: CardData[];
  popup: PopupConfig | null;
  handleOpenPopup: (popup: PopupConfig) => void;
  handleClosePopup: () => void;
  handleCardLike: (card: CardData) => Promise<void>;
  handleCardDelete: (card: CardData) => Promise<void>;
};

export default function Main(props: MainProps): React.JSX.Element {
  const {
    cards,
    popup,
    handleOpenPopup,
    handleClosePopup,
    handleCardLike,
    handleCardDelete,
  } = props;
  const { currentUser } = useContext(CurrentUserContext);

  const newCardPopup: PopupConfig = {
    title: 'Nuevo lugar',
    contentClassName: 'popup__content_type_new-card',
    children: <NewCard />,
  };
  const editProfilePopup: PopupConfig = {
    title: 'Editar perfil',
    contentClassName: 'popup__content_type_edit',
    children: <EditProfile />,
  };
  const editAvatarPopup: PopupConfig = {
    title: 'Cambiar foto de perfil',
    contentClassName: 'popup__content_type_avatar',
    children: <EditAvatar />,
  };

  return (
    <main className='content'>
      <section className='profile page__section'>
        <button
          aria-label='Cambiar foto de perfil'
          className='profile__avatar-button'
          type='button'
          onClick={() => handleOpenPopup(editAvatarPopup)}
        >
          <img
            alt={`Avatar de ${currentUser?.name ?? 'usuario'}`}
            className='profile__image'
            src={currentUser?.avatar}
          />
          <span className='profile__avatar-overlay'>
            <img
              alt=''
              className='profile__avatar-edit-icon'
              src={editIcon}
            />
          </span>
        </button>
        <div className='profile__info'>
          <h1 className='profile__title'>{currentUser?.name}</h1>
          <button
            aria-label='Editar perfil'
            className='profile__edit-button'
            type='button'
            onClick={() => handleOpenPopup(editProfilePopup)}
          ></button>
          <p className='profile__description'>{currentUser?.about}</p>
        </div>
        <button
          aria-label='Agregar tarjeta'
          className='profile__add-button'
          type='button'
          onClick={() => handleOpenPopup(newCardPopup)}
        ></button>
      </section>
      <section className='cards page__section'>
        <ul className='cards__list'>
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              handleOpenPopup={handleOpenPopup}
              handleCardLike={handleCardLike}
              handleCardDelete={handleCardDelete}
            />
          ))}
        </ul>
      </section>
      {popup && (
        <Popup
          onClose={handleClosePopup}
          title={popup.title}
          contentClassName={popup.contentClassName}
          isOpen={popup !== null}
        >
          {popup.children}
        </Popup>
      )}
    </main>
  );
}
