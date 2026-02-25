import '../style.css'
import { useState} from "react"
import Board from '../components/Board.tsx'
import { createBoard, revealTile, toggleFlagTile, addMinesToBoard, checkForEndstate ,revealBoard} from "../components/board.ts"
import {getBestMove} from "../components/engine.ts";

function Home() {
    const [width, setWidth] = useState(12)
    const [activeWidth, setActiveWidth] = useState(12)
    const [height, setHeight] = useState(10)
    const [mineNum, setMineNum] = useState(10)
    const [aiSpeed, setAiSpeed] = useState(1000)
    const [boardData, setBoardData] = useState<ReturnType<typeof createBoard> | null>(null)
    const [minesPrimed, setMinesPrimed] = useState<boolean>(false)
    const [gameStatus, setGameStatus] = useState<"playing" | "won" | "lost">("playing")

    // Logic: Stop all clicks if game is not 'playing'
    const handleTileLeftClick = (tileId: number) => {
        if (!boardData || gameStatus !== "playing") return

        let newBoard = [...boardData]
        if (!minesPrimed) {
            newBoard = addMinesToBoard(newBoard, tileId, mineNum, width)
            setMinesPrimed(true)
        }
        newBoard = revealTile(newBoard, tileId, width)

        const gameState = checkForEndstate(newBoard, mineNum)
        if (gameState !== 0 ){
            newBoard = revealBoard(newBoard)
        }
        if (gameState === -1) setGameStatus("lost")
        else if (gameState === 1) setGameStatus("won")

        setBoardData(newBoard)
    }

    const handleTileRightClick = (tileId: number) => {
        if (!boardData || gameStatus !== "playing") return
        const newBoard = toggleFlagTile(boardData, tileId)
        setBoardData([...newBoard])
    }

    const resetGame = () => {
        setActiveWidth(width)
        setGameStatus("playing")
        const newBoard = createBoard(width, height)
        setBoardData(newBoard)
        setMinesPrimed(false)
    }

    const playAiMove = ()=>{
        if (!boardData || gameStatus !== "playing") return;
        const move = getBestMove(boardData,width,mineNum)
        console.log(move)
        if (move.action === "reveal") {
            handleTileLeftClick(move.tileId)
        }else{
            handleTileRightClick(move.tileId)
        }
    }
    return (
        <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden font-sans">
            {/* Sidebar: Fixed to the left */}
            <aside className="w-72 bg-zinc-900 border-r border-zinc-800 p-6 flex flex-col shrink-0">
                <h1 className="text-xl font-black mb-8 tracking-tighter border-b border-zinc-800 pb-4">
                    MINESWEEPER
                </h1>

                <div className="space-y-6 flex-1">
                    <section>
                        <label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Width: {width}</label>
                        <input type="range" min={3} max={50} value={width} onChange={(e) => setWidth(Number(e.target.value))} />
                    </section>

                    <section>
                        <label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Height: {height}</label>
                        <input type="range" min={3} max={50} value={height} onChange={(e) => setHeight(Number(e.target.value))} />
                    </section>

                    <section>
                        <label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Mines: {mineNum}</label>
                        <input type="range" min={1} max={Math.floor((activeWidth * height) * 0.8)} value={mineNum} onChange={(e) => setMineNum(Number(e.target.value))} />
                    </section>

                    <button
                        onClick={resetGame}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-black rounded uppercase text-sm transition-all active:scale-95 shadow-lg"
                    >
                        {boardData ? "Restart" : "Start Game"}
                    </button>
                    <button
                        onClick={playAiMove}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-black rounded uppercase text-sm transition-all active:scale-95 shadow-lg"
                    >
                        Ai move
                    </button>
                    <section>
                        <label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Ai speed (ms): {aiSpeed}</label>
                        <input type="range" min={1} max={3000} value={aiSpeed} onChange={(e) => setAiSpeed(Number(e.target.value))} />
                    </section>
                </div>

                <div className="text-[10px] text-zinc-600 text-center">
                    Left-Click: Reveal | Right-Click: Flag
                </div>
            </aside>

            {/* Main Game Area */}
            <main className="flex-1 overflow-auto flex flex-col">
                {/* Status Bar */}
                <div className="h-20 flex items-center px-10 shrink-0 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-10">
                    {gameStatus === "playing" ? (
                        <div className="text-zinc-500 font-bold uppercase tracking-widest animate-pulse">
                            Game in Progress...
                        </div>
                    ) : (
                        <div className={`text-3xl font-black uppercase tracking-tighter ${gameStatus === 'won' ? 'text-green-500' : 'text-red-500'}`}>
                            {gameStatus === "won" ? "You Won!" : "Game Over"}
                        </div>
                    )}
                </div>

                {/* Board Container */}
                <div className="board-container">
                    {boardData ? (
                        <Board
                            width={activeWidth}
                            height={height}
                            tiles={boardData}
                            onTileLeftClick={handleTileLeftClick}
                            onTileRightClick={handleTileRightClick}
                        />
                    ) : (
                        <div className="m-auto text-zinc-700 text-xl font-medium border-2 border-dashed border-zinc-800 p-20 rounded-xl">
                            Configure board settings to begin
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

export default Home