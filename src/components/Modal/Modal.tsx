import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  type DialogHTMLAttributes,
  type FC,
  type MouseEventHandler,
  type Ref,
} from "react";

export const Modal: FC<
  DialogHTMLAttributes<HTMLDialogElement> & {
    open: boolean;
    onClose: () => void;
    unmountOnClose?: boolean;
    ref?: Ref<HTMLDialogElement>;
    children: React.ReactNode;
  } & ({ "aria-label": string } | { "aria-labelledby": string })
> = ({ open, onClose, className, ref, children, unmountOnClose, ...props }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useImperativeHandle(ref, () => dialogRef.current!);

  const fakeClose = useCallback(() => {
    dialogRef.current?.classList.add("closing");
  }, []);

  const handleClickOutside: MouseEventHandler<HTMLDialogElement> = useCallback(
    (e) => {
      const { clientX, clientY, currentTarget } = e;
      const { x, y, width, height } = currentTarget.getBoundingClientRect();

      const clickOutside =
        clientX < x ||
        clientX > x + width ||
        clientY < y ||
        clientY > y + height;

      if (clickOutside) {
        fakeClose();
      }
    },
    [],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      // Closed from parent
      fakeClose();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClick={handleClickOutside}
      // Closed on escape key
      onCancel={(e) => {
        e.preventDefault();
        fakeClose();
      }}
      onAnimationEnd={(e) => {
        const dialog = e.currentTarget;
        if (dialog.classList.contains("closing")) {
          dialog.classList.remove("closing");
          dialog.close();
          onClose();
        }
      }}
      className={`modal ${className ?? ""} `}
      {...props}
    >
      {unmountOnClose ? open && children : children}
    </dialog>
  );
};
