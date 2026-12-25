import { createContext, useContext } from "react"

export const PreviewContext = createContext(false)

// true in preview mode, false while editing
export function usePreview() {
    return useContext(PreviewContext)
}