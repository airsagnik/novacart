import type { IconType } from 'react-icons';
import classes from './CardWithIconAndTitle.module.css';

function CardWithTitleAndIcon({ title, Icon }: { title: string, Icon: IconType }) {
    return (<div className={classes.cardDecoration}>
        <Icon size="60px" color='white'/>
        <h4>{title}</h4>
    </div>);
}

export default CardWithTitleAndIcon;