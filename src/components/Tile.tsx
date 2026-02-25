import type { TileType } from "../Types"

type TileProps = {
    tile: TileType
    onLeftClick: () => void
    onRightClick: () => void
}

export default function Tile({ tile, onLeftClick, onRightClick }: TileProps) {
    const getNumberColor = (count: number) => {
        const colors: Record<number, string> = {
            1: "text-blue-500", 2: "text-green-500", 3: "text-red-500",
            4: "text-purple-600", 5: "text-yellow-700", 6: "text-cyan-600",
            7: "text-zinc-900", 8: "text-zinc-500",
        }
        return colors[count] || ""
    }

    const stateStyles = tile.revealed
        ? "bg-zinc-300 shadow-inner cursor-default"
        : "bg-zinc-600 hover:bg-zinc-500 shadow-[inset_1px_1px_0px_rgba(255,255,255,0.1),_inset_-1px_-1px_0px_rgba(0,0,0,0.2)] active:scale-95 cursor-pointer"

    return (
        <div
            // Added 'relative' here to anchor the absolute child
            className={`relative w-8 h-8 flex items-center justify-center font-black text-base select-none rounded-sm transition-all duration-75 ${stateStyles}`}
            onClick={onLeftClick}
            onContextMenu={(e) => {
                e.preventDefault()
                onRightClick()
            }}
        >
            {/* DEV REMOVE*/}
            <span className="absolute top-0.5 left-0.5 text-[8px] leading-none text-red-600 opacity-50 font-normal">
                {tile.id}
            </span>

            {tile.revealed && !tile.mine && tile.count > 0 && (
                <span className={getNumberColor(tile.count)}>{tile.count}</span>
            )}
            {tile.revealed && tile.mine && "💣"}
            {!tile.revealed && tile.flagged && <span className="text-red-600">🚩</span>}
        </div>
    )
}