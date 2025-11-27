import logo from './logo.svg';
import './App.css';
import React, {useState} from "react";
function App() {

const [weight,setweight]=useState(0);
const [height,setheight]=useState(0);

const[bmi,setbmi]=useState('');
const[message,setMessage]=useState('');

//Logic

      let calcBmi=(e)=>
      {
          e.preventDefault();
           if(weight===0 || height ===0)
            {
              alert('please enter a valid weight weight and height');
            } 

            else{
              let bmi=((weight/height*height)*703);
              setbmi(bmi.toFixed(1));
              //

              if(bmi<25)
              {
                setMessage('You are under weight');
              }

              else if(bmi>=25 && bmi<30)
              {
                setMessage('You are a fit person');
              }

              else
              {
                setMessage('You are overweight');
              }
            }
      }
    
     // reload
     
     let reload=()=>
     {
       window.location.reload();
     }
  return ( 
      
     <div className='container'>
      <h2>BMI Calculator</h2>
      <form onSubmit={calcBmi}>
        <div>
          <label>Weight(lbs)</label>
          <input type ="text" placeholder="enter weight value" value={weight}
          onChange={(e)=> setweight(e.target.value)}/>
        </div>

           <div>
          <label>height(in)</label>
          <input type ="text" placeholder="enter weight value" value={height}
          onChange={(e)=> setheight(e.target.value)}/>
        </div>
        <div>
          <button className='btn' type='submit'>Submit</button>
          <button className='btn btn-outline' onClick={reload} type='submit'>Reload</button>
        </div>

        <div className='cemter'>
          <h3>your BMI is:{bmi}</h3>
          <p>{message}</p>
        </div>
      </form>
     </div>
  );
}

export default App;
