
function ToggleButton ({ options, selected, onToggle }) {
    return (
    <div className="toggle-button">
        {options.map((option, index) => (
            <button
                key={index}
                className={selected === option ? 'selected' : ''}
                onClick={() => onToggle(option)}
            >
                {option}
            </button>
        ))}
        <div className={`selected-block ${selected === 'Почта' ? 'email' : 'phone'}`}>
       </div>
    </div>
    )
}

export default ToggleButton;