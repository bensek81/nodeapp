1747

Mon Oct 04 2021 19:27:46 GMT+0100 (GMT+01:00)

  code-examples  javascript  react check if focused  ?

function Input(props) {
    const [hasFocus, setFocus] = useState(false);
    return ( < input {
                ...props
            }
            onFocus = {
                () => setFocus(true)
            }
            onBlur = {
                () => setFocus(false)
            }
            />   ); }

