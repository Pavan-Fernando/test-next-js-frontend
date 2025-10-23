import ButtonComponent from "@/app/button";


export default async function About(){
    console.log("Test Server rendering")

    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
    console.log(posts);
    return <div>
        {" "}
        <ButtonComponent />
    </div>
}