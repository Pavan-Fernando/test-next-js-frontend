import {notFound} from "next/navigation";

async function fetchUserDetails(id: string) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!response.ok) return null;
    const user = await response.json();
    console.log(user);
    return user
}
export default async function UserDetails({params}: {params: Promise<{userId: string}>}) {

    const { userId } = await params;

    const user = await fetchUserDetails(userId)

    if (!user) {
        notFound();
    }
    return (
        <div>
            {" "}
            <h1>Welcome {user.name}</h1>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
        </div>
    )
}