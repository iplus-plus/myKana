import { useEffect, useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import Loader from "./Loader";
import fetchData from "../utils/fetchData";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { X } from "lucide-react";

const DetailKanji = ({
    kanji,
    setKanji,
    kanjiToggle,
    currentData,
    setCurrentPage,
    currentPage,
    totalPage
}) => {
    const currentKanji = currentData?.[kanji];
    const { data, isPending } = useQuery({
        queryKey: ["detail-kanji", currentKanji],
        queryFn: () =>
            fetchData(`https://kanjiapi.dev/v1/kanji/${currentKanji}`),
        enabled: !!currentKanji
    });

    useEffect(() => {
        document.body.style.overflow = kanjiToggle.toggle ? "hidden" : "auto";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [kanjiToggle.toggle]);
    const handleClose = () => {
        const closeTimeout = setTimeout(() => {
            setKanji(undefined);
        }, 300);
        kanjiToggle.close();

        
    };

    return (
        <div
            className={`modal__kanji flex ${
                kanjiToggle.toggle ? "show-modal__kanji" : ""
            }`}
        >
            <div className="detail__kanji">
                <button
                    onClick={handleClose}
                    className="close-modal__kanji flex"
                >
                    <X strokeWidth={3} size={18} />
                </button>

                {isPending ? (
                    <Loader />
                ) : (
                    <>
                        <div className="basic__information flex">
                            <div className="kanji__character flex">
                                <p>{data?.kanji}</p>
                            </div>

                            <div className="right__section">
                                <div>
                                    <span className="detail__jlpt">jlpt</span>
                                    <p>N{data?.jlpt}</p>
                                </div>
                                <div>
                                    <span>frequency</span>
                                    <p>{data?.freq_mainichi_shinbun}</p>
                                </div>
                                <div>
                                    <span>strokes</span>
                                    <p>{data?.stroke_count}</p>
                                </div>
                            </div>
                        </div>
                        <div className="kanji__meaning">
                            <h5>Meaning</h5>
                            <p>
                                <em>{data?.meanings.join(", ")}.</em>
                            </p>
                        </div>

                        <DetailTab
                            on={data?.on_readings}
                            kun={data?.kun_readings}
                        />

                        <DetailNavigation
                            kanji={kanji}
                            currentData={currentData}
                            currentPage={currentPage}
                            totalPage={totalPage}
                            setKanji={setKanji}
                            setCurrentPage={setCurrentPage}
                        />
                    </>
                )}
            </div>
        </div>
    );
};

const DetailTab = ({ kun, on }) => {
    return (
        <div className="detail__tab">
            <div className="detail__controller flex">
                <span>onyomi</span>
                <p>{on?.map(item => item).join(", ")}</p>
            </div>
            <div className="detail__controller flex">
                <span>kunyomi</span>
                <p>{kun?.map(item => item).join(", ")}</p>
            </div>
        </div>
    );
};

const DetailNavigation = ({
    currentPage,
    kanji,
    totalPage,
    currentData,
    setKanji,
    setCurrentPage
}) => {
    const handleNext = () => {
        if (kanji >= currentData.length - 1) {
            if (currentPage === totalPage) return;
            setCurrentPage(prev => prev + 1);
            setKanji(0);
            return;
        }
        setKanji(prev => prev + 1);
    };
    const handlePrev = () => {
        if (kanji <= 0) {
            if (currentPage === 1) return;
            setCurrentPage(prev => prev - 1);
            setKanji(currentData.length - 1);
            return;
        }
        setKanji(prev => prev - 1);
    };
    return (
        <div className="detail__navigation flex">
            <button
                disabled={currentPage === 1 && kanji === 0}
                onClick={handlePrev}
            >
                <ArrowLeft />
            </button>
            <button
                disabled={
                    currentPage === totalPage &&
                    kanji === currentData.length - 1
                }
                onClick={handleNext}
            >
                <ArrowRight />
            </button>
        </div>
    );
};

export default DetailKanji;
