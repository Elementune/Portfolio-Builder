import { useEffect, useRef } from "react"
import { Minus, X } from "lucide-react"
import PillButton from "../../components/buttons/PillButton"
import RoundButton from "../../components/buttons/RoundButton"
import { createId } from "../../utils/createId"
import { usePreview } from "../../utils/PreviewContext"
import EditableText from "../../components/fields/EditableText"
import FileButton from "../../components/buttons/FileButton"
import ImagePicker from "../../components/fields/ImagePicker"

function ProjectDialog({ project, onChange, onClose }) {
    const dialog = useRef(null)
    const { blocks } = project
    const isPreview = usePreview()
    const visibleBlocks = isPreview ? blocks.filter((block) => block.value.trim()) : blocks

    useEffect(() => {
        if (!dialog.current.open) dialog.current.showModal()
    }, [])

    function addBlock(type, value = "") {
        onChange({ blocks: [...blocks, { id: createId(), type, value }] })
    }

    function changeBlock(id, value) {
        onChange({ blocks: blocks.map((block) => (block.id === id ? { ...block, value } : block)) })
    }

    function deleteBlock(id) {
        onChange({ blocks: blocks.filter((block) => block.id !== id) })
    }

    function handleClick(event) {
        // The dialog itself is only clicked when you click outside its content
        if (event.target === dialog.current) dialog.current.close()
    }

    return (
        <dialog
            ref={dialog}
            className="project-dialog"
            aria-label={isPreview ? "Project" : "Edit project"}
            onClose={onClose}
            onClick={handleClick}
        >
            <div className="project-content">
                <div className="project-close">
                    <RoundButton small icon={X} label="Close" onClick={() => dialog.current.close()} />
                </div>

                <ImagePicker image={project.image} onChange={(image) => onChange({ image })} />

                <EditableText
                    as="h2"
                    className="project-heading"
                    placeholder="project heading"
                    value={project.heading}
                    onChange={(heading) => onChange({ heading })}
                />

                {visibleBlocks.map((block) => (
                    <div key={block.id} className="project-block">
                        {block.type === "video" ? (
                            <video src={block.value} controls />
                        ) : (
                            <EditableText
                                className={`project-${block.type}`}
                                rows={block.type === "description" ? 3 : 1}
                                placeholder={`add ${block.type}`}
                                autoFocus={block.value === ""}
                                value={block.value}
                                onChange={(value) => changeBlock(block.id, value)}
                            />
                        )}
                        {!isPreview && (
                            <RoundButton
                                small
                                icon={Minus}
                                label={`Delete ${block.type}`}
                                onClick={() => deleteBlock(block.id)}
                            />
                        )}
                    </div>
                ))}

                {!isPreview && (
                    <div className="project-buttons">
                        <PillButton small onClick={() => addBlock("subheading")}>add subheading</PillButton>
                        <PillButton small onClick={() => addBlock("description")}>add description</PillButton>
                        <FileButton
                            kind="video"
                            className="pill-btn is-small"
                            onPick={(video) => addBlock("video", video)}
                        >
                            add video
                        </FileButton>
                    </div>
                )}
            </div>
        </dialog>
    )
}

export default ProjectDialog