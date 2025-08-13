"use strict";
class Comment {
    constructor(commentId, authorId, commentText) {
        this.commentId = commentId;
        this.authorId = authorId;
        this.commentText = commentText;
        this.replyList = [];
    }
    addReply(reply) {
        this.replyList.push(reply);
    }
}
class Post {
    constructor(postId, authorId, postText) {
        this.postId = postId;
        this.authorId = authorId;
        this.postText = postText;
        this.likedUsers = [];
        this.commentList = [];
    }
    addLike(userId) {
        if (!this.likedUsers.includes(userId)) {
            this.likedUsers.push(userId);
        }
    }
    addComment(comment) {
        this.commentList.push(comment);
    }
}
class User {
    constructor(userId) {
        this.userId = userId;
        this.userPosts = [];
        this.followingList = [];
    }
    createPost(postText) {
        const post = new Post(Date.now(), this.userId, postText);
        this.userPosts.push(post);
        return post;
    }
    comment(post, commentText) {
        const comment = new Comment(Date.now(), this.userId, commentText);
        post.addComment(comment);
    }
    follow(user) {
        if (!this.followingList.includes(user)) {
            this.followingList.push(user);
        }
    }
    likePost(post) {
        post.addLike(this.userId);
    }
    viewFeed() {
        console.log(`Feed of User ${this.userId}:`);
        this.followingList.forEach(followedUser => {
            followedUser.userPosts.forEach(post => {
                console.log(`Post ${post.postId} from User ${followedUser.userId}: ${post.postText}`);
            });
        });
    }
}
// Example usage
const userA = new User(1);
const userB = new User(2);
const postA1 = userA.createPost("Hello, this is my first post!");
userB.follow(userA);
userB.viewFeed();
userB.likePost(postA1);
userB.comment(postA1, "Very nice!");
console.log(`Post ${postA1.postId} has ${postA1.likedUsers.length} likes`);
console.log(`Post ${postA1.postId} has ${postA1.commentList.length} comments`);
