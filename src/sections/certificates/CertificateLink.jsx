import { useState } from "react"
import { toWebUrl } from "../../utils/toWebUrl"
import { usePreview } from "../../utils/PreviewContext"
import "../../styles/links.css"

function CertificateLink({ link, onChange }) {
    const isPreview = usePreview()
    const [draft, setDraft] = useState(null) // the text being typed, or null when not editing
    const [isInvalid, setIsInvalid] = useState(false)

    function changeDraft(text) {
        setDraft(text)
        setIsInvalid(false)
    }

    function save() {
        if (draft === null) return

        const url = draft.trim() === "" ? "" : toWebUrl(draft)
        if (url === null) {
            setIsInvalid(true)
            return
        }

        onChange(url)
        changeDraft(null)
    }

    function handleKeyDown(event) {
        if (event.key === "Enter") save()
        if (event.key === "Escape") changeDraft(null)
    }

    if (isPreview) {
        if (!link) return null
        return (
            <a className="text-btn" href={link} target="_blank" rel="noopener noreferrer">
                view certificate
            </a>
        )
    }

    if (draft === null) {
        return (
            <button type="button" className="text-btn" onClick={() => changeDraft(link)}>
                {link ? "edit certificate link" : "add certificate link"}
            </button>
        )
    }

    return (
        <input
            className="link-input"
            type="text"
            inputMode="url"
            autoCapitalize="none"
            spellCheck={false}
            autoFocus
            placeholder="add certificate link"
            aria-label="Certificate link"
            aria-invalid={isInvalid}
            value={draft}
            onChange={(e) => changeDraft(e.target.value)}
            onBlur={save}
            onKeyDown={handleKeyDown}
        />
    )
}

export default CertificateLink