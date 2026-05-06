import { useEffect } from "react";
import { X } from "lucide-react";

const ModalContainer = ({ data, children }) => {
    return (
        <div
            className={`modal__container ${
                data.toggle && "show-modal__container"
            } flex`}
        >
            <button onClick={data.close} className="flex btn-close__modal">
                <X size={30} />
            </button>
            <div className="modal__content">{children}</div>
        </div>
    );
};

export default ModalContainer;
