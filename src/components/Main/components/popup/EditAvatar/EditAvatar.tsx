import { useContext, useRef } from 'react';
import CurrentUserContext from '../../../../../contexts/CurrentUserContext.tsx';

export default function EditAvatar(): React.JSX.Element {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (avatarRef.current) {
      void handleUpdateAvatar({ avatar: avatarRef.current.value });
    }
  };

  return (
    <form
      className='popup__form'
      id='avatar-form'
      name='avatar-form'
      noValidate
      onSubmit={handleSubmit}
    >
      <label className='popup__field'>
        <input
          className='popup__input popup__input_type_avatar'
          id='avatar-link'
          name='avatar'
          placeholder='Enlace a la nueva foto'
          ref={avatarRef}
          required
          type='url'
        />
        <span className='popup__error' id='avatar-link-error'></span>
      </label>
      <button className='button popup__button' type='submit'>
        Guardar
      </button>
    </form>
  );
}
