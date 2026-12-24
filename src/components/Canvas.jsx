import { Plus } from "lucide-react"
import RoundButton from "./RoundButton"

function Canvas() {
    return (
        <section className="canvas" aria-label="Portfolio sections">
            <RoundButton icon={Plus} label="Add portfolio section" tooltip="click to add a section" />
        </section>
    )
}

export default Canvas