import classes from './MultiImageCarouselWithButton.module.css'
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import { useRef } from 'react';

type Props = {
    items: React.ReactNode[];
};
function MultiImageCarouselWithButton({ items }: Props) {
    const scrollRef = useRef<HTMLDivElement>(null);
    function scrollTo(direction : string)
    {
        if(scrollRef.current)
        {
            const {clientWidth} = scrollRef.current;
            const scrollTo = direction == "left" ? -clientWidth : clientWidth;

            scrollRef.current.scrollBy({
                left:scrollTo,
                behavior:'smooth'
            });
        }

    }
    return <div className={classes.carouselPlaceHolder}>
        <div className={classes.leftButton}>
            <MdKeyboardArrowLeft onClick={()=>scrollTo("left")} />
        </div>

        <div className={classes.imagesHolder} ref={scrollRef}>
            {...items}
        </div>

        <div className={classes.rightButton} onClick={()=>scrollTo("right")}>
            <MdKeyboardArrowRight />
        </div>
    </div>

}

export default MultiImageCarouselWithButton;