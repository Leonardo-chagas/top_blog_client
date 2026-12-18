import type { CommentData } from "../types";

type CommentsProps = {
    comments: CommentData[]
}

function Comments({comments}:CommentsProps){
    return(
        <div className="pt-2">
            {
                comments.map((comment, index) => (
                    <div className="flex flex-col rounded-md border border-black items-start max-w-3xs m-auto mb-2 px-1">
                        <h5 className="font-bold text-black text-sm">{comment.username}</h5>
                        <p className="text-start text-gray-800">{comment.text}</p>
                    </div>
                ))
            }
        </div>
    );
}

export default Comments;