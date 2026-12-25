import {Eye} from "lucide-react"

function Header({onPreview}) {
    return (
        <header className="header">
            <button type="button" className="preview-btn" onClick={onPreview}><Eye size="1.3em" strokeWidth={1.5} aria-hidden="true"/>Preview</button>
        </header>
    )
}

export default Header