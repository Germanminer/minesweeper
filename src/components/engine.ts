import type {Board} from "../Types.ts";
import {getHiddenNeighborIds,getFlaggedNeighborIds,getRevealedNeighborIds,getHiddenUnflaggedTileIds,getFlaggedTiles} from "./board.ts";
export function getBestMove(board:Board,width:number,mineNum:number) {
    //basic check for neighbors
    for (let i = 0; i < board.length; i++) {
        if(board[i].revealed && board[i].count !== 0){
            const hiddenUnflaggedNeighbors = getHiddenNeighborIds(board,i,width)
            const flaggedNeighbors = getFlaggedNeighborIds(board,i,width)
            const revealedNeighbors = getRevealedNeighborIds(board,i,width)
            const count = board[i].count;
            if(hiddenUnflaggedNeighbors.length>0 && (hiddenUnflaggedNeighbors.length === (count-flaggedNeighbors.length))){
                return {action: "flag",tileId:hiddenUnflaggedNeighbors[0]};
            }
            if(flaggedNeighbors.length===count && hiddenUnflaggedNeighbors.length>0){
                return {action: "reveal", tileId:hiddenUnflaggedNeighbors[0]}
            }
            const minesLeftI = board[i].count - flaggedNeighbors.length;
            //This could be all other revealed tiles not just the neighbors
            for (let j = 0; j < revealedNeighbors.length; j++) {
                const tileJ = board[revealedNeighbors[j]];
                const hiddenJ = getHiddenNeighborIds(board, revealedNeighbors[j], width);
                const flagsJ = getFlaggedNeighborIds(board, revealedNeighbors[j], width);
                const minesLeftJ = tileJ.count - flagsJ.length;

                const setJ = new Set(hiddenJ);
                const I_subset_of_J = hiddenUnflaggedNeighbors.every(id => setJ.has(id));

                if (I_subset_of_J && hiddenJ.length > hiddenUnflaggedNeighbors.length) {
                    const neighborDiff = hiddenJ.length - hiddenUnflaggedNeighbors.length;
                    const mineDiff = minesLeftJ - minesLeftI;

                    const extraTiles = hiddenJ.filter(id => !new Set(hiddenUnflaggedNeighbors).has(id));

                    if (mineDiff === neighborDiff) {
                        return { action: "flag", tileId: extraTiles[0] };
                    }

                    if (mineDiff === 0) {
                        return { action: "reveal", tileId: extraTiles[0] };
                    }
                }
            }


        }
    }
    //Guess
    return safeGuess(board,width,mineNum);
}
function safeGuess(board:Board,width:number,mineNum:number) {
    const riskMap = new Map<number,number>()
    const remainingMines = mineNum - getFlaggedTiles(board);
    const unkownTiles = getHiddenUnflaggedTileIds(board);
    for (let i = 0; i < board.length; i++) {
        if (!board[i].revealed){
            //const hiddenNeighbors = getHiddenNeighborIds(board,i,width)
            const revealedNeighbors = getRevealedNeighborIds(board,i,width)
            //const flaggedNeighbors = getFlaggedNeighborIds(board,i,width)
            if(revealedNeighbors.length===0){
                riskMap.set(i,remainingMines/unkownTiles.length);
            }else{
                const risks = [];
                for (let j = 0; j < revealedNeighbors.length; j++) {
                    const count = board[revealedNeighbors[j]].count;
                    const flags = getFlaggedNeighborIds(board,revealedNeighbors[j], width).length;
                    const hiddenNeighborsJ = getHiddenNeighborIds(board, revealedNeighbors[j], width).length;
                    risks.push((count-flags)/hiddenNeighborsJ);
                }
                riskMap.set(i,Math.max(...risks));
            }
        }
    }
    console.log(riskMap);
    let lowestId = null;
    let lowestPercentage = Infinity;
    for (const [id,percentage] of riskMap){
        if(percentage<lowestPercentage){
            lowestPercentage = percentage;
            lowestId = id;
        }
    }

    return {action: "reveal", tileId:lowestId};
}