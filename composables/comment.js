export function useComment(){
    const comments = ref([])

    const addComment = (postId,commentText) =>{
        comments.value.push({
            id: Date.now(),
            postId: postId,
            text:commentText,
            replies:[]
        })
    }

    const addReply = (commentId,replyText)=>{
        const comment = comments.value.find(i => i.id === commentId)
        if(comment){
            comment.replies.push({id:Date.now(),text:replyText})
        }else{
            console.log('there is an error')
        }
    }
    return {comments,addComment,addReply}
}