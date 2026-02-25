import type {Board} from "../Types.ts";
//Not mine, Fisher-Yates shuffle
function shuffle(array:Board) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
function countMinesNearby(board: Board,tileId:number, width:number) {
    let count = 0;
    const neighborIds = getNeighborIds(board,tileId,width)
    for (let j = 0; j < neighborIds.length; j++) {
        if (board[neighborIds[j]] && board[neighborIds[j]].mine) {
            count++;
        }
    }
    return count;
}
export function getHiddenUnflaggedTileIds(board:Board){
    const output = [];
    for (let i = 0; i < board.length; i++) {
        if(!board[i].revealed && !board[i].flagged) {
            output.push(i);
        }
    }
    return output;
}
export function getFlaggedTiles(board:Board){
    let count = 0;
    for (let i = 0; i < board.length; i++) {
        if(board[i].flagged) count++
    }
    return count;
}
export function getHiddenNeighborIds(board: Board, tileId:number, width:number):number[] {
    const neighborIds = getNeighborIds(board,tileId,width)
    const ids = [];
    for (let i = 0; i < neighborIds.length; i++) {
        if (!board[neighborIds[i]].revealed&&!board[neighborIds[i]].flagged) {
            ids.push(neighborIds[i]);
        }
    }
    return ids;
}
export function getFlaggedNeighborIds(board: Board, tileId:number, width:number) {
    const neighborIds = getNeighborIds(board,tileId,width)
    const ids = [];
    for (let i = 0; i < neighborIds.length; i++) {
        if (board[neighborIds[i]].flagged) {
            ids.push(neighborIds[i]);
        }
    }
    return ids;
}
export function getRevealedNeighborIds(board: Board, tileId:number, width:number) {
    const neighborIds = getNeighborIds(board,tileId,width)
    const ids = [];
    for (let i = 0; i < neighborIds.length; i++) {
        if (board[neighborIds[i]].revealed&&board[neighborIds[i]].count!==0) {
            ids.push(neighborIds[i]);
        }
    }
    return ids;
}
export function getNeighborIds( board: Board,tileId: number, width: number): number[] {
    const neighbors: number[] = []
    const row = Math.floor(tileId / width)
    const col = tileId % width
    const height = board.length / width

    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue
            const r = row + dr
            const c = col + dc
            if (r >= 0 && r < height && c >= 0 && c < width) {
                neighbors.push(r * width + c)
            }
        }
    }
    return neighbors
}
export function createBoard(width:number,height:number){
    const board = [];
    for(let i=0;i<width*height;i++){
        board.push({id:i,mine:false,revealed:false,flagged:false,count:0})
    }
    return board;
}
export function addMinesToBoard(board:Board,tileId:number,mines:number,width:number){
    const newBoard = board.map(tile => ({ ...tile }))
    shuffle(newBoard);
    const neighborIds = getNeighborIds(newBoard,tileId,width)
    neighborIds.push(tileId)
    for(let i=0;i<mines;i++){
        //Clicked tile
        if(neighborIds.includes(newBoard[i].id)){
            mines++;
        }else{
            newBoard[i].mine = true;
        }
    }
    newBoard.sort((a,b) => a.id - b.id)
    for(let i=0;i<newBoard.length;i++){
        newBoard[i].count = countMinesNearby(newBoard,newBoard[i].id,width);
    }
    console.log(newBoard);
    return newBoard;
}
export function revealTile(board: Board, tileId: number,width:number): Board {
    if(board[tileId].flagged) return board;

    const newBoard = board.map(tile => ({ ...tile }))

    if(newBoard[tileId].mine){
        newBoard[tileId].revealed = true;
        return newBoard;
    }
    function floodFill(id:number){
        const tile = newBoard[id]
        if(tile.revealed|| tile.mine) return
        tile.revealed = true
        if(tile.count===0){
            for (const neighborId of getNeighborIds(newBoard,id,width)){
                floodFill(neighborId);
            }
        }
    }
    floodFill(tileId)
    return newBoard
}
export function revealBoard(board:Board){
    const newBoard = board.map(tile => ({ ...tile }))

    for(let i=0;i<newBoard.length;i++){
        newBoard[i].revealed = true;
    }
    return newBoard;
}
export function toggleFlagTile(board:Board,tileId:number){
    const newBoard = board.map(tile => ({ ...tile }))
    if(newBoard[tileId]){
        newBoard[tileId].flagged = !newBoard[tileId].flagged
    }
    return newBoard
}

export function checkForEndstate(board:Board,mines:number){
    const newBoard = board.map(tile => ({ ...tile }))
    const revealedCount:number = newBoard.filter(tile => tile.revealed).length;
    const mineExploded:boolean = newBoard.some(tile => tile.mine && tile.revealed)
    if (mineExploded) return -1;
    if(revealedCount ===newBoard.length-mines){
        return 1;
    }
    return 0;
}