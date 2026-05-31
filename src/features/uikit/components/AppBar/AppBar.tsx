import classes from './AppBar.module.css';
import CategoryMenu from '../CategoryMenu/CategoryMenu';
import SearchBar from '../SearchBar/SearchBar';


function AppBar() {
   return <div className={classes.appBar}>
      <div className={classes.topRow}>
         <div className={classes.left}>
            <h1 className={classes.logoDesktop}>NovaCart</h1>
            <CategoryMenu />
            <h1 className={classes.logoMobile}>NovaCart</h1>
            <div className={classes.searchBarDesktop}>
               <SearchBar />
            </div>
         </div>
         <div className={classes.right}>
            <div className={classes.actionsDesktop}>Location</div>
            <div>Profile</div>
            <div>Cart</div>
         </div>
      </div>

      <div className={classes.middleRow}>
         <SearchBar />
      </div>

      <div className={classes.lastRow}>
         <div className={classes.actionMobile}>Location</div>
      </div>

      {/* <div className={classes.header}>
         <h1>NovaCart</h1>
         <CategoryMenu />
         <SearchBar />
      </div>
      <div className={classes.actions}>
         <div>Location</div>
         <div>Profile</div>
         <div>Cart</div>
      </div> */}

   </div>
}

export default AppBar;