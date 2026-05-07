import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import useToggle from "../hooks/useToggle";
import SelectLevel from "./SelectLevel";
import DetailKanji from "./DetailKanji";
import Pagination from "./Pagination";
import Loader from "./Loader";
import fetchData from "../utils/fetchData";

const Main = ({ kanjiToggle }) => {
    const [level, setLevel] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [kanji, setKanji] = useState(undefined);
    const { data, isPending } = useQuery({
        queryKey: ["jlpt-level", level],
        queryFn: () =>
            fetchData(`https://kanjiapi.dev/v1/
kanji/jlpt-${level}`),
        staleTime: Infinity
    });
    const totalPage = Math.ceil(data?.length / 10);
    const currentData = useMemo(
        () => data?.slice((currentPage - 1) * 10, currentPage * 10),
        [data, currentPage]
    );
    useEffect(() => {
        setCurrentPage(1);
    }, [level]);

    return (
        <>
            <DetailKanji
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                currentData={currentData}
                kanji={kanji}
                setKanji={setKanji}
                kanjiToggle={kanjiToggle}
            />

            <main>
                <div className="centering">
                    <div className="main__header flex">
                        <h1>JLPT N{level} Kanji</h1>
                        <SelectLevel level={level} setLevel={setLevel} />
                    </div>
                    <div className="kanji__list">
                        {isPending && <Loader />}
                        {currentData?.map((item, i) => (
                            <div
                                onClick={() => {
                                    setKanji(i);
                                    kanjiToggle.open();
                                }}
                                className="kanji flex"
                                key={item}
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                    {!isPending && (
                        <Pagination
                            pagination={{
                                currentPage,
                                totalPage,
                                setCurrentPage
                            }}
                        />
                    )}
                </div>
            </main>
        </>
    );
};

export default Main;
