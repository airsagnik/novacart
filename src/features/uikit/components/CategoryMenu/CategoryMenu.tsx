import { GiHamburgerMenu } from "react-icons/gi";
import classes from './CategoryMenu.module.css';
function CategoryMenu() {
   return (
   <div className={classes.categoryMenu}>
      <GiHamburgerMenu />
      <h4 className={classes.titleDesktop}>Menu</h4>
   </div>);
}

export default CategoryMenu;