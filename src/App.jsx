import { evaluate } from "mathjs";
import styles from "./App.module.css";
import Display from "./Components/display";
import Buttons from "./Components/Buttons";
import { useState } from "react";


function App() {
  
let [calval, setcalval]=useState("")
let onButtonclick = (buttontext) => {

  if (buttontext === "AC") {
    setcalval("");
  } 
  else if (buttontext === "=") {
    try {
      let result = evaluate(calval);
      setcalval(result.toString());
    } catch {
      setcalval("Error");
    }
  }
  else if (buttontext === "sin" || buttontext === "cos" || buttontext === "tan" || buttontext === "log" || buttontext === "sqrt") {
    setcalval(calval + buttontext + "(");
  }
  else {
    setcalval(calval + buttontext);
  }
};



  return <div className={styles.full}>
            <h1 className={styles.h1tag}>Let's Solve <br />Something</h1>
    <div className={styles.calculator}>
    <h2 className={styles.h2tag}>CALCULATOR</h2>
     <Display displayvalue={calval}></Display>
     <Buttons onButtonclick={onButtonclick}></Buttons>

  </div>
  </div>
}
export default App;