import { useState ,useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
    const [page,setPage]=useState("game");
    const changePage =()=>{
        setPage("game")
    }
    const[gameState,setGameState]=useState("result");
    const changeGameState =()=>{
        setGameState("waiting")
    }
    const[reactionTime,setReactionTime]=useState(null);
    const startTimeRef=useRef(null);
    const[isClicked,setIsClicked]=useState(false);
    const randomDelay=Math.floor(Math.random()*3000)+1000;
    const [scores, setScores] = useState([]);
    const bestScore = Math.min(...scores);
    const [showScores, setShowScores] = useState(false);
   useEffect(() => {
    if (gameState == "waiting") {
        console.log(randomDelay);
        const timer = setTimeout(() => {
            setGameState("green");
            startTimeRef.current = Date.now();
        }, randomDelay);

        return () => {
            clearTimeout(timer);
        };
    }

    if (gameState == "failed") {
        const timer = setTimeout(() => {
            setGameState("start");
        }, 1500);

        return () => {
            clearTimeout(timer);
        };
    }

}, [gameState]);


  return (
    <>
    {page=="home" && 
    <div className='min-h-screen bg-blue-300'>
        <div  className='flex text-4xl justify-center items-center min-h-screen'>
            <button onClick={changePage}  className='p-4 border hover:bg-yellow-600 border-yellow-600 active:shadow-2xl bg-yellow-400 rounded-xl'>
            Play
            </button>
        </div>
    </div>

    }
    
    {page=="game" && 
    
    <div  className='min-h-screen'>
        { gameState=="start" && 
            <div  className='flex  justify-center items-center min-h-screen'>
            <button onClick={changeGameState} className='rounded-xl  shadow-xs p-5 text-4xl hover:bg-yellow-700 bg-yellow-400'>Let's Go</button>
            </div>}
        { gameState=="waiting" && 
            <div onClick={()=>{
                 setGameState("failed");
                
            }} 
            className='flex justify-center  items-center min-h-screen'>
                <h1>Wait for Green Screen...</h1>
            </div>}

        { gameState=="green" && 
            <div onClick={ ()=>{
               const currTime=Date.now();
               setIsClicked(true);
               const reaction=(currTime-startTimeRef.current)/1000
               setReactionTime(reaction);
               setScores(prev => [...prev, reaction]);
               console.log(scores);

                setTimeout(() => {
                    setGameState("result");
                }, 200);
               
            }
             } className='flex justify-center text-4xl active:bg-green-900 bg-green-500 items-center min-h-screen'>
                <h1  >CLICK!! </h1>
            </div>}
        { gameState=="result" && 
            <div className="flex justify-center min-h-screen items-center bg-yellow-300 ">
                
               <div className='py-4 flex-cols gap-4 justify-center items-center text-4xl text-center m-3'><div>Reaction Time : {reactionTime} s</div>
               <div className='py-4 flex justify-center items-center text-4xl m-3 text-center '>
                Best Time : {bestScore} s
               </div>
               <div className='flex justify-center'>
                <button onClick={()=>{
                    setReactionTime(null);
                    setIsClicked(false);
                    setGameState("start");
                }} className='rounded-xl px-3 m-3 active:shadow hover:bg-red-700 py-3 bg-red-500 text-white text-3xl  p-3'>Try Again</button></div>
               </div>
            </div>}
        { gameState=="failed" && 
           <div 
            
           className='flex min-h-screen bg-red-400 justify-center items-center text-6xl font-bold 
           '><div className="text-center">
            OOPS !!<br></br>
            TOO EARLY...
            </div>
           </div>
            }
        
    </div>
    
    }
    </>
  )
}

export default App
