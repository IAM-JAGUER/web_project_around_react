import { useContext } from 'react';
import type { CardData, PopupConfig } from '../../../../types/types.ts';
import CurrentUserContext from '../../../../contexts/CurrentUserContext.tsx';
import ImagePopup from '../popup/ImagePopup/ImagePopup.tsx';
import RemoveCard from '../popup/RemoveCard/RemoveCard.tsx';

type CardProps = {
  card: CardData;
  handleOpenPopup: (popup: PopupConfig) => void;
  handleCardLike: (card: CardData) => Promise<void>;
  handleCardDelete: (card: CardData) => Promise<void>;
};

export default function Card(props: CardProps): React.JSX.Element {
  const { card, handleOpenPopup, handleCardLike, handleCardDelete } = props;
  const { currentUser } = useContext(CurrentUserContext);
  const { name, link, isLiked, owner } = card;
  const isOwnCard = currentUser?._id === owner;

  const imagePopup: PopupConfig = {
    children: <ImagePopup card={card} />,
  };
  const removeCardPopup: PopupConfig = {
    title: '¿Estás seguro?',
    contentClassName: 'popup__content_type_confirm',
    children: (
      <RemoveCard card={card} handleCardDelete={handleCardDelete} />
    ),
  };
  const cardLikeButtonClassName = `card__like-button ${
    isLiked ? 'card__like-button_is-active' : ''
  }`;

  return (
    <li className='card'>
      <img
        className='card__image'
        src={link}
        alt={name}
        onClick={() => handleOpenPopup(imagePopup)}
      />
      {isOwnCard && (
        <button
          aria-label='Eliminar tarjeta'
          className='card__delete-button'
          type='button'
          onClick={() => handleOpenPopup(removeCardPopup)}
        />
      )}
      <div className='card__description'>
        <h2 className='card__title'>{name}</h2>
        <button
          aria-label='Me gusta'
          type='button'
          className={cardLikeButtonClassName}
          onClick={() => {
            void handleCardLike(card);
          }}
        />
      </div>
    </li>
  );
}
