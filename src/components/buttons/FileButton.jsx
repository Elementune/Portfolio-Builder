import { useRef } from "react"

// A button that opens the file manager. kind is "image" or "video"
function FileButton({ kind, onPick, className, label, children }) {
    const input = useRef(null)

    function handleChange(event) {
        const file = event.target.files[0]
        event.target.value = "" // lets the same file be picked again later

        if (file?.type.startsWith(`${kind}/`)) onPick(URL.createObjectURL(file))
    }

    return (
        <>
            <input ref={input} type="file" accept={`${kind}/*`} hidden onChange={handleChange} />
            <button
                type="button"
                className={className}
                aria-label={label}
                onClick={() => input.current.click()}
            >
                {children}
            </button>
        </>
    )
}

export default FileButton