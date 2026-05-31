import { useState } from 'react';
import classes from './carouselWithButtonAndIndicator.module.css';
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";


export interface CarousalItem {
    imageUrl: string;
    navigationUrl: string;
}

export default function CarouselWithButtonAndIndicator({
    carousalItem,
}: { carousalItem: CarousalItem[] }) {

    const [currentIndex, setIndex] = useState(0);


    function onButtonClick(isPrev: boolean) {

        if (isPrev) {
            const newIndex = (currentIndex - 1 < 0) ? (carousalItem.length - 1) : (currentIndex - 1);
            setIndex((newIndex));
        }
        else {
            const newIndex = (currentIndex + 1 >= carousalItem.length) ? 0 : currentIndex + 1;
            setIndex(newIndex);
        }

    }

    return (
        <div>
            <div className={classes.carouselContainer}>
                <img className={classes.carouselImage} src={carousalItem[currentIndex].imageUrl} alt="img1" />
                <div className={classes.leftButton}>
                    <FaChevronLeft onClick={() => onButtonClick(true)} />
                </div>
                <div className={classes.rightButton}>
                    <FaChevronRight onClick={() => onButtonClick(false)} />
                </div>
                <div className={classes.indicatorHolder}>
                    {carousalItem.map((item, index) => <div key={index} className={classes.indicator} style={{ backgroundColor: currentIndex == index ? 'grey' : 'white' }}></div>)}
                </div>

            </div>


        </div>

    );

}


