//useState (core concept)
// What problem state solves

// Props = data coming from outside
// State = data that changes inside a component

// If the UI changes → state changed


import { useState } from "react";
export function State(){

    const [likes,setLikes]=useState(0);

    function handleLike(){
        setLikes(likes+1);
    }


    return (
        <>
            <button onClick={handleLike}>Like {likes}</button>
            {/* provide the function's reference(handlike) instead of calling it directly which may result in infinite loop */}
        </>
    )
}