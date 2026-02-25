import Tile from "./Tile"
import type { BoardProps } from "../Types"
import React from "react"

export default function Board({ width, tiles, onTileLeftClick, onTileRightClick }: BoardProps) {
    return (
        <div className="flex justify-center items-center p-8 bg-zinc-950 min-h-screen">
            <div
                className="board border-4 border-zinc-800"
                style={{ "--cols": width } as React.CSSProperties}
            >
                {tiles.map((tile) => (
                    <Tile
                        key={tile.id}
                        tile={tile}
                        onLeftClick={() => onTileLeftClick(tile.id)}
                        onRightClick={() => onTileRightClick(tile.id)}
                    />
                ))}
            </div>
        </div>
    )
}