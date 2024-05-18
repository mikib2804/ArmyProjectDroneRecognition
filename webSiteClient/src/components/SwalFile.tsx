import React from "react";
import "../css/swalStyle.css";

interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  icon: JSX.Element;
  buttonInputEL: JSX.Element;
  mainButtonClickFunc: () => void;
}

const Dialog: React.FC<DialogProps> = ({
  isOpen,
  onClose,
  title,
  children,
  icon,
  buttonInputEL,
  mainButtonClickFunc,
}) => {
  return (
    isOpen && (
      <div className="dialog-overlay">
        <div className="dialog">
          <div className="dialog-header">
            <h2>{title}</h2>
            <button className="close-btn" onClick={onClose}>
              &times;
            </button>
          </div>
          <div className="dialog-content">{children}</div>
          <button className="main-button" onClick={mainButtonClickFunc}>
            {icon}
            {buttonInputEL}
          </button>
        </div>
      </div>
    )
  );
};

export default Dialog;
