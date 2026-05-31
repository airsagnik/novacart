import classes from './AutoCarousalWithHeadingText.module.css';
import { useRef, useEffect} from 'react';

function AutoCarousalWithHeadingText({ headerText, items }: { headerText: string, items: React.ReactNode[] }) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const speed = 1;

    useEffect(() => {
        const container = scrollRef.current;
        let animationFrameId : number;
        const startScrolling = () => {
            console.log("executing");
            if (container) {
                container!.scrollLeft = container!.scrollLeft + speed;

                if (container.scrollLeft > container.scrollWidth - container.clientWidth) {
                    container.scrollLeft = 0;
                }
            }

            console.log("requesting animation");

            animationFrameId = requestAnimationFrame(startScrolling);
        };

        console.log("")

        animationFrameId = requestAnimationFrame(startScrolling);

        return ()=>cancelAnimationFrame(animationFrameId);
    }, []);

    return <div className={classes.autoCarousalHolder}>
        <h2>{headerText}</h2>
        <div className={classes.autocarousalitem} ref={scrollRef}>
            {...items}
        </div>
    </div>
}

export default AutoCarousalWithHeadingText;