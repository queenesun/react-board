import { useQuery } from "@tanstack/react-query"
import { getPosts } from "../api/posts"
import { Link } from "react-router-dom"

export default function PostListPage() {
    const { data: posts, isLoading, error } = useQuery({
        queryKey: ['posts'],
        queryFn: getPosts,
    })

    if (isLoading) return <div>LOADING...</div>
    if (error) return <div>ERROR!!</div>

    return (
        <>
            <h1>게시판</h1>
            <ul>
                {posts?.map((post) => (
                    <Link to={`/post/${post.id}`}>
                        <li key={post.id}>
                            <h2>{post.title}</h2>
                            <p>{new Date(post.created_at).toLocaleDateString()}</p>
                        </li>
                    </Link>

                ))}
            </ul>
        </>
    )
}