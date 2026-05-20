import React, { useState, useEffect, useRef } from "react";

function Learninghttpreq() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const count = useRef(0);
    // This is how you make HTTP requests in React (Frontend)
    useEffect(() => {
        count.current = count.current + 1;
        // We need a valid URL to fetch from. I've changed it back to fetch user 1.
        fetch(`https://jsonplaceholder.typicode.com/users/${count.current}`)
            .then(response => response.json())
            .then(data => {
                setUser(data);
                setLoading(false); // Turn off loading screen
            });
    }, [count]);

    if (loading) return <p>Loading....</p>

    console.log("User Data: ", user, count.current)
    return (
        <div>
            <h1>{user.name}</h1>
            <p>Email: {user.email}</p>

        </div>

    );

}


export default Learninghttpreq;