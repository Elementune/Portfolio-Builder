import './buttons.css'

function RoundButton({icon: Icon, label, tooltip, small = false, onClick, ...rest}) {
    return (
        <button
            type="button"
            className={small ? "round-btn is-small" : "round-btn"}
            aria-label={label}
            data-tooltip={tooltip}
            onClick={onClick}
            {...rest}
        >
            <Icon size="1.7em" strokeWidth={0.7} aria-hidden="true"></Icon>
        </button>
    )
}

export default RoundButton