import {Eye} from "lucide-react"

function Header() {
    return (
        <header className="header">
            <button type="button" className="preview-btn"><Eye size="1.3em" strokeWidth={1.5} aria-hidden="true"/>Preview</button>
        </header>
    )
}

export default Header