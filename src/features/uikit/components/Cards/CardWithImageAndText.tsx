import classes from './CardWithImageAndText.module.css';

function CardWithImageAndText() {
    return <div className={classes.bankoffercards}>
        <div>
            image
        </div>
        <div className={classes.divider}></div>
        <div>
            <span className={classes.boldText}>5% off upto 7000</span> instant discount on credit card
        </div>
    </div>
}

export default CardWithImageAndText;