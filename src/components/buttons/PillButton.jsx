import "./buttons.css"

function PillButton({children, tooltip, small = false, type = "button", onClick}) {
    return (
        <button    
            type={type}
            className={small ? "pill-btn is-small" : "pill-btn"}
            data-tooltip={tooltip}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default PillButton