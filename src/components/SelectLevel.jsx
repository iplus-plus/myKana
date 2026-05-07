import { useState, useEffect, useRef } from "react";
import useToggle from "../hooks/useToggle";
import { ChevronDown, CircleCheck } from "lucide-react";

const SelectLevel = ({ setLevel, level }) => {
    const { toggle, open, close, switchToggle } = useToggle(false);
    const selectRef = useRef(null);
    useEffect(() => {
        if (!toggle) return;
        const handleOutside = e => {
            if (!selectRef.current.contains(e.target)) {
                close();
            }
        };
        document.addEventListener("click", handleOutside);

        return () => {
            document.removeEventListener("click", handleOutside);
        };
    }, [toggle]);
    return (
        <div
            ref={selectRef}
            className={`select__container ${toggle ? "active-select" : ""}`}
        >
            <div
                onClick={e => {
                    switchToggle();
                    e.stopPropagation();
                }}
                className={`select__result flex 
                }`}
            >
                N{level}
                <ChevronDown className={toggle ? "rotate" : ""} size={18} />
            </div>
            <ul
                className={`list__level flex ${
                    toggle ? "show-list__level" : ""
                }`}
            >
                {[5, 4, 3, 2, 1].map(item => (
                    <li
                        onClick={() => {
                            setLevel(item);
                            close();
                        }}
                        key={item}
                    >
                        N{item} {item === level && <CircleCheck size={14} />}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SelectLevel;
