import { useRef } from "react";
import  classes from "./SingleCardScrollCarousal.module.css";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";



function SingleCardScrollCarousal({ headerText, items }: { headerText: string, items: React.ReactNode[] }) {
    
    const scrollRef = useRef<HTMLDivElement>(null);
       function scrollTo(direction : string)
       {
           if(scrollRef.current)
           {
               const {clientWidth} = scrollRef.current;
               const newWidth = (clientWidth/items.length) + 8;
               const scrollTo = direction == "left" ? -newWidth : newWidth;
   
               scrollRef.current.scrollBy({
                   left:scrollTo,
                   behavior:'smooth'
               });
           }
   
       }


    return <div>
        <div>
           <h2>{headerText}</h2> 
        </div>
        <div className={classes.carrouselBody}>
            <div className={classes.buttons}>
                <MdKeyboardArrowLeft onClick={()=>scrollTo("left")}/>
            </div>
            <div className={classes.cardSection} ref={scrollRef}>
                {...items}
            </div>
            <div className={classes.buttons}>
                <MdKeyboardArrowRight onClick={()=>scrollTo("right")}/>
            </div>

        </div>
    </div>


}

export default SingleCardScrollCarousal;