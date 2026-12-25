import { useState } from "react"
import { usePreview } from "../../utils/PreviewContext"
import { createProject } from "../shared/createItems"
import CardSection from "../shared/CardSection"
import ProjectDialog from "./ProjectDialog"

function ProjectsSection({ items, onChange }) {
    const isPreview = usePreview()
    const [openId, setOpenId] = useState(null)
    const openProject = items.find((item) => item.id === openId)

    function updateOpenProject(changes) {
        onChange(items.map((item) => (item.id === openId ? { ...item, ...changes } : item)))
    }

    return (
        <>
            <CardSection
                name="project"
                items={items}
                onChange={onChange}
                createItem={createProject}
                renderAction={(item) => {
                    // In preview, there is only something to open if details were added
                    if (isPreview && !item.blocks.some((block) => block.value.trim())) return null

                    return (
                        <button type="button" className="text-btn" onClick={() => setOpenId(item.id)}>
                            {isPreview ? "view project" : "edit project"}
                        </button>
                    )
                }}
            />

            {openProject && (
                <ProjectDialog
                    project={openProject}
                    onChange={updateOpenProject}
                    onClose={() => setOpenId(null)}
                />
            )}
        </>
    )
}

export default ProjectsSection