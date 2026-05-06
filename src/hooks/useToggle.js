import { useState } from "react";

function useToggle(initial = false) {
    const [toggle, setToggle] = useState(initial);
    const open = () => {
        setToggle(true);
    };
    const close = () => {
        setToggle(false);
    };
    const switchToggle = () => {
        setToggle(!toggle);
    };
    return { toggle, setToggle, open, close, switchToggle };
}

export default useToggle;
