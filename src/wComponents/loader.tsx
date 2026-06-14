export default function Loader () {
    return (
        /* From Uiverse.io by yohohopizza */
        <div className="flex flex-row gap-2" role="status" aria-label="Loading">
            <div className="w-4 h-4 rounded-full bg-primary animate-bounce"></div>
            <div className="w-4 h-4 rounded-full bg-primary animate-bounce [animation-delay:-.3s]"></div>
            <div className="w-4 h-4 rounded-full bg-primary animate-bounce [animation-delay:-.5s]"></div>
            <span className="sr-only">Loading…</span>
        </div>
    )
}