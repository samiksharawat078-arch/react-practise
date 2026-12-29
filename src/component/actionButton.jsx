import { memo } from "react";

function ActionButton({onAction}) {
    console.log("action button rendering");
    return(
        <button onClick={onAction}>show message</button>
    )
}

export default memo(ActionButton);