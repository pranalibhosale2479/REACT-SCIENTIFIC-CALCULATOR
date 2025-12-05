import styles from "./Display.module.css";

function Display({displayvalue}) {
   return <input className={styles.indisplay} type="text" value={displayvalue} />
 

}
export default Display;