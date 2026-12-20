import PostEditor from "../../_components/PostEditor";

export default function EditPost({ params }) {
  return <PostEditor key={params.id} postId={params.id} />;
}
