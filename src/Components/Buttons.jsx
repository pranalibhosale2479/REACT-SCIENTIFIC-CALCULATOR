import styles from "./Buttons.module.css";
function Buttons({onButtonclick}) {

    let Buttonitem=["AC","1","2","3","+","4","5","6","-","7","8","9","*","/","0",".","sin","cos","tan","sqrt","log","(",")","%","π","e","^","="]
    return <div className={styles.buttoncontainer}>
        {Buttonitem.map(Buttonitem =>   <button  className={styles.buttons} onClick={()=> onButtonclick(Buttonitem)}>{Buttonitem}</button>)}
      
    </div>
}
export default Buttons;