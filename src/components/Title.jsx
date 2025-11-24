import React, { Children } from "react";

const Title =({framework, name, children})=>{
    return <h1>{framework} Launch {name} {children}</h1>
}
export default Title