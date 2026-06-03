import { useState ,useEffect,useRef, useEffectEvent } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
    const [page,setPage]=useState("home");
    const changePage =()=>{
        setPage("game")
    }
    const[gameState,setGameState]=useState("start");
    const changeGameState =()=>{
        setGameState("waiting")
    }
    const[reactionTime,setReactionTime]=useState(null);
    const startTimeRef=useRef(null);
    const[isClicked,setIsClicked]=useState(false);
    const randomDelay=Math.floor(Math.random()*3000);
    const [scores, setScores] = useState([]);
    const bestScore =
    scores.length > 0
        ? Math.min(...scores)
        : "--";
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

    const handleReaction=()=>{
        const currTime=Date.now();
        setIsClicked(true);
        const reaction = (currTime-startTimeRef.current)/1000;
        setReactionTime(reaction);
        setScores(prev=> [...prev,reaction]);
        setTimeout(()=>{
            setGameState("result");
        },200);
    }

    useEffect(()=>{
        const handleKeyPress = (event) => {
            if(event.key === " "){
            if(gameState === "green"){
                handleReaction();
            }

            if(gameState === "waiting"){
                setGameState("failed");
            }
        }
};  
        //start listening

        window.addEventListener("keydown",handleKeyPress)
        return()=>{
            //stop listening
            window.removeEventListener("keydown",handleKeyPress);
        };
    },[gameState])
  return (
    <>
    {page=="home" &&
<div className="min-h-screen bg-gradient-to-b from-sky-300 to-blue-500 flex flex-col">

    <div className="flex-1 flex flex-col justify-center items-center">

        <h1 className="text-7xl font-black text-white drop-shadow-lg mb-4">
            REACTION TEST
        </h1>

        <p className="text-2xl text-white mb-10 text-center">
            Test your reflexes and beat your best reaction time
        </p>

        <button
            onClick={changePage}
            className="
            px-10 py-5
            text-4xl
            rounded-2xl
            bg-yellow-400
            hover:bg-yellow-500
            hover:scale-110
            transition-all duration-300
            shadow-2xl
            "
        >
            Play Now
        </button>

    </div>

    <div className="text-center text-white pb-6">
        <p className="text-lg">
            A mini game developed by Omkar using React + Vite
        </p>
    </div>

</div>
}
    
    {page=="game" && 
    
    <div  className='min-h-screen'>
        {gameState=="start" &&
<div className='flex flex-col justify-center items-center min-h-screen bg-slate-100'>

    <h1 className='text-6xl font-black mb-8'>
        ⚡ Reaction Test
    </h1>

    <div className='bg-white hover:scale-110 transition-all duration-300 rounded-3xl shadow-xl p-8 mb-10 max-w-xl'>

        <h2 className='text-3xl font-bold mb-4 text-center'>
            How to Play
        </h2>

        <div className='text-xl space-y-3'>
            <p>🟡 Click <b>Let's Go</b></p>
            <p>🔵 Wait for the green screen</p>
            <p>🖱️ Click anywhere when it turns green</p>
            <p>⌨️ Or press <b>Spacebar</b></p>
            <p>⚠️ Clicking too early will fail the round</p>
            <p>🏆 Try to achieve the best reaction time</p>
        </div>

    </div>

    <button
        onClick={changeGameState}
        className='
        hover:scale-110 transition-all duration-300
        rounded-xl hover:cursor-pointer shadow-xl
        px-8 py-5 text-4xl
        hover:bg-yellow-700 bg-yellow-400'
    >
        Let's Go
    </button>

</div>
}
        { gameState=="waiting" && 
            <div onClick={()=>{
                 setGameState("failed");
                
            }} 
            className='flex justify-center  items-center min-h-screen'>
                <h1>Wait for Green Screen...</h1>
            </div>}

        { gameState=="green" && 
            <div onClick={handleReaction} 
              className='flex justify-center text-4xl active:bg-green-900 bg-green-500 items-center min-h-screen'>
                <h1  >CLICK!! </h1>
            </div>}
        { gameState=="result" && 
            
               

            <div className="flex relative justify-center min-h-screen items-center bg-yellow-300 ">
                
                <button
                onClick={()=>setShowScores(true)}
                className='absolute top-4 right-4 rounded-lg bg-black hover:bg-gray-500 hover:scale-110 transition-all duration-300 shadow-xl hover:cursor-pointer p-3 text-white text-3xl'>Recent Scores</button>
                <div className='
                    bg-white
                    rounded-4xl
                    shadow-2xl
                    px-16
                    py-10
                    w-[700px]
                    hover:scale-105
                    transition-all
                    duration-300
                    '>
               <div className='py-4 flex-cols gap-4 justify-center items-center text-4xl text-center m-3'>
                <h1 className='text-center text-2xl font-bold tracking-widest text-gray-500 mb-6'>
                        RESULTS
                    </h1><div className='text-center'>
                        <div className='text-7xl font-black'>
                            {reactionTime} s
                        </div>

                        <div className='text-gray-500 text-xl mt-2'>
                            Your Reaction Time
                        </div>
                    </div>
                    <div className='h-px bg-gray-300 my-8'></div>
               <div className='py-4 flex justify-center items-center text-4xl m-3 text-center '>
                Best Time : {bestScore} s
               </div></div>
               <div className='border-t border-gray-300 pt-5 mt-5'>

                <div className='flex justify-between text-2xl'>

                    <span>Games Played</span>

                    <span>{scores.length}</span>

                </div>

            </div>
               
               <div className='flex justify-center'>
                <button onClick={()=>{
                    setReactionTime(null);
                    setIsClicked(false);
                    setGameState("start");
                }} className='rounded-xl px-3 m-3 active:shadow hover:bg-red-700 hover:scale-110 hover:cursor-pointer  py-3 bg-black text-white text-3xl  p-3 transition-all duration-300 '>Try Again</button></div>
               </div>
            </div>
            }
            {showScores && (
                <div className="fixed inset-0 transition-all duration-300 bg-black/50 flex justify-center items-center">
                    <div className="bg-white relative p-50  m-10 rounded-xl shadow-2xl">
                        <h1 className='text-3xl absolute top-4 right-25 '>Recent Scores</h1>

                        <button className='absolute top-4 right-5 text-4xl p-2 rounded-xl hover:cursor-pointer hover:shadow-2xs hover:bg-gray-200' onClick={() => setShowScores(false)}>
                            X
                        </button>
                        <div>
                        {
                            scores.map((score,index) => {
                                return (
                                    <div>
                                      {index+1})  {score.toFixed(3)} s
                                    </div>
                                )
                            })
                        }
                        </div>
                        
                    </div>
                </div>
            )}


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
