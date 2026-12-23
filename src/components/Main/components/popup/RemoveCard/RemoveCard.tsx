import type { CardData } from '../../../../../types/types.ts';

type RemoveCardProps = {
  card: CardData;
  handleCardDelete: (card: CardData) => Promise<void>;
};

export default function RemoveCard(props: RemoveCardProps): React.JSX.Element {
  const { card, handleCardDelete } = props;

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void handleCardDelete(card);
  };

  return (
    <form
      className='popup__form'
      id='remove-card-form'
      name='remove-card-form'
      onSubmit={handleSubmit}
    >
      <button className='button popup__button' type='submit'>
        Sí
      </button>
    </form>
  );
}
