type PopupProps = {
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
  isOpen: boolean;
  contentClassName?: string;
};

export default function Popup(props: PopupProps): React.JSX.Element {
  const { title, children, onClose, isOpen, contentClassName } = props;
  const defaultContentClassName = title
    ? ''
    : 'popup__content_content_image';
  const popupContentClassName = `popup__content ${
    contentClassName ?? defaultContentClassName
  }`;

  return (
    <div className={`popup ${isOpen ? 'popup_is-opened' : ''}`}>
      <div className={popupContentClassName}>
        <button
          aria-label='Cerrar ventana emergente'
          className='popup__close'
          type='button'
          onClick={onClose}
        />
        {title && <h3 className='popup__title'>{title}</h3>}
        {children}
      </div>
    </div>
  );
}
