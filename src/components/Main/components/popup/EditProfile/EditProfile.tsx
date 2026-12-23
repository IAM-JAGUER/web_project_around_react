import { useContext, useState } from 'react';
import CurrentUserContext from '../../../../../contexts/CurrentUserContext.tsx';

export default function EditProfile(): React.JSX.Element {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);
  const [name, setName] = useState(currentUser?.name || '');
  const [description, setDescription] = useState(currentUser?.about || '');

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void handleUpdateUser({ name, about: description });
  };

  return (
    <form
      className='popup__form'
      id='edit-profile-form'
      name='edit-profile-form'
      noValidate
      onSubmit={handleSubmit}
    >
      <label className='popup__field'>
        <input
          className='popup__input popup__input_type_name'
          id='profile-name'
          maxLength={40}
          minLength={2}
          name='name'
          placeholder='Nombre'
          required
          type='text'
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <span className='popup__error' id='profile-name-error'></span>
      </label>
      <label className='popup__field'>
        <input
          className='popup__input popup__input_type_description'
          id='profile-description'
          maxLength={200}
          minLength={2}
          name='description'
          placeholder='Acerca de mí'
          required
          type='text'
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <span className='popup__error' id='profile-description-error'></span>
      </label>
      <button className='button popup__button' type='submit'>
        Guardar
      </button>
    </form>
  );
}
