import { usePreview } from "../../utils/PreviewContext"

function EditableText({ value, onChange, placeholder, className, as: Tag = "p", autoFocus = false, rows = 1 }) {
    const isPreview = usePreview()

    if (isPreview) {
        if (value.trim() === "") return null
        return <Tag className={`editable preview-text ${className}`}>{value}</Tag>
    }

    return (
        <textarea
            className={`editable ${className}`}
            rows={rows}
            placeholder={placeholder}
            aria-label={placeholder}
            autoFocus={autoFocus}
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
    )
}

export default EditableText