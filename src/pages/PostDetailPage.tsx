import { useQuery } from "@tanstack/react-query"
import { getPost } from "../api/posts"
import { useParams } from "react-router-dom"

export default function PostDetailPage() {
    const { id } = useParams()
    const { data: post, isLoading } = useQuery({
        queryKey: ['post', id],
        queryFn: () => getPost(Number(id)),
    })

    if (isLoading) return <div>LOADING...</div>
    if (!post) return <div>CAN'T FIND ANY POSTS</div>

    return (
        <>
            <h1>{post.title}</h1>
            <p>{new Date(post.created_at).toLocaleDateString()}</p>
            <div>{post?.content}</div>
        </>
    )
}