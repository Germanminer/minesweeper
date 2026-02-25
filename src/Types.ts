export type BoardProps = {
    width: number
    height: number
    tiles: TileType[]
    onTileLeftClick : (tileId:number) => void
    onTileRightClick : (tileId:number) => void
}
export type TileType = {
    id: number;
    mine: boolean;
    revealed: boolean;
    flagged: boolean;
    count: number;
}
export type Board = TileType[]