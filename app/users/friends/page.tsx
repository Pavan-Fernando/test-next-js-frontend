
async function makePostRequest(){
    const res = await fetch(`http://localhost:3001/api/hello`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: "John" })
    });

    const data = await res.json();
    return {data};
}

export default async function Friends(){
    const {data} = await makePostRequest()
    return <div>Welcome Friends, {data.message}</div>
}