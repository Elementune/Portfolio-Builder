import { usePreview } from "../../utils/PreviewContext"
import FileButton from "../buttons/FileButton"

function ImagePicker({ image, onChange }) {
    const isPreview = usePreview()

    if (isPreview) {
        if (!image) return null
        return <div className="image-picker"><img src={image} alt="" /></div>
    }

    return (
        <FileButton
            kind="image"
            className="image-picker"
            label={image ? "Change image" : undefined}
            onPick={onChange}
        >
            {image ? <img src={image} alt="" /> : "Insert Image"}
        </FileButton>
    )
}

export default ImagePicker