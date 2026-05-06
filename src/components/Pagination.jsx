import { useState } from "react";

const Pagination = ({ pagination }) => {
    const { currentPage, setCurrentPage, totalPage } = pagination;
    return (
        <div className="pagination">
            <div>
                {["before", "next"].map(it => (
                    <ButtonNav
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        action={it}
                        totalPage={totalPage}
                        key={it}
                    />
                ))}
            </div>
            <GoTo
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPage={totalPage}
            />
        </div>
    );
};

const ButtonNav = ({ currentPage, setCurrentPage, action, totalPage }) => {
    const handleClick = () => {
        setCurrentPage(prev => (action === "next" ? prev + 1 : prev - 1));
    };
    return (
        <button
            className="btn-nav__page"
            disabled={currentPage === (action === "next" ? totalPage : 1)}
            onClick={handleClick}
        >
            {action}
        </button>
    );
};

const GoTo = ({ currentPage, setCurrentPage, totalPage }) => {
    const [value, setValue] = useState("");
    const handleSubmit = e => {
        e.preventDefault();
        if (!value) return;
        if (value > totalPage) {
            setCurrentPage(Number(totalPage));
            setValue("");
            return;
        }
        setCurrentPage(Number(value));
        setValue("");
    };
    return (
        <form onSubmit={handleSubmit} className="flex">
            <label for="pageNumber">Go To</label>
            <input
                type="number"
                name="pageNumber"
                id="pageNumber"
                onChange={e => setValue(e.target.value)}
                value={value}
                placeholder={`${currentPage} / ${totalPage}`}
            />
        </form>
    );
};

export default Pagination;
