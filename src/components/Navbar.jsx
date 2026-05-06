import React from "react";
import ModalContainer from "./ModalContainer";
import ModalKana from "./ModalKana";
import useToggle from "../hooks/useToggle";

const Navbar = ({ kanjiToggle }) => {
    const hiraganaModal = useToggle(false);
    const katakanaModal = useToggle(false);
    return (
        <>
            <ModalContainer data={hiraganaModal}>
                <ModalKana url="/hiragana.png" />
            </ModalContainer>
            <ModalContainer data={katakanaModal}>
                <ModalKana url="/katakana.png" />
            </ModalContainer>
            <div className="navbar">
                <div className="centering flex">
                    <button
                        style={{ zIndex: kanjiToggle?.toggle ? 100 : "auto" }}
                        onClick={hiraganaModal.open}
                    >
                        hiragana
                    </button>
                    <button
                        style={{ zIndex: kanjiToggle?.toggle ? 100 : "auto" }}
                        onClick={katakanaModal.open}
                    >
                        katakana
                    </button>
                </div>
            </div>
        </>
    );
};

export default Navbar;
