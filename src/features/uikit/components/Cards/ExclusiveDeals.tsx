import classes from "./ExclusiveDeals.module.css";
import { FaRegHeart } from "react-icons/fa";

function ExclusiveDealsCard({ title, discountedPrice, actualPrice, ratings, imageUrl }: { imageUrl: string, title: string, discountedPrice: string, actualPrice: string, ratings: string }) {
    return <div className={classes.cardHolder}>
        <div className={classes.favIcon}>
            <FaRegHeart />
        </div>
        <div>
            <img className={classes.image} src={imageUrl} alt="" />
        </div>
        <div>
            <h3>{title}</h3>
        </div>
        <br></br>
        <h4>{discountedPrice} <span className={classes.actualPrice}>{actualPrice}</span></h4>
        <RatingWidget rating={ratings}/>
    </div>
}

function RatingWidget({rating}:{rating:string})
{
   
    return <div className={classes.stars} style={{"--rating":parseFloat(rating)} as React.CSSProperties}/>;

}

export default ExclusiveDealsCard;