import classes from './SearchBar.module.css';
import { FaSearch } from "react-icons/fa";

function SearchBar() {
   return (
    <div className={classes.searchBarHolder}>
      <input className={classes.searchBar} type='text' placeholder='What are you looking for?' />
      <FaSearch className={classes.searchIcon}/> 
    </div>
    
   );
}

export default SearchBar;