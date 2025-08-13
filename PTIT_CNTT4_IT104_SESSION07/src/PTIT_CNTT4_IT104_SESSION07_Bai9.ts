class Comment {
    public commentId: number;
    public authorId: number;
    public commentText: string;
    public replyList: Comment[];

    constructor(commentId: number, authorId: number, commentText: string) {
        this.commentId = commentId;
        this.authorId = authorId;
        this.commentText = commentText;
        this.replyList = [];
    }

    addReply(reply: Comment): void {
        this.replyList.push(reply);
    }
}

class Post {
    public postId: number;
    public authorId: number;
    public postText: string;
    public likedUsers: number[];
    public commentList: Comment[];

    constructor(postId: number, authorId: number, postText: string) {
        this.postId = postId;
        this.authorId = authorId;
        this.postText = postText;
        this.likedUsers = [];
        this.commentList = [];
    }

    addLike(userId: number): void {
        if (!this.likedUsers.includes(userId)) {
            this.likedUsers.push(userId);
        }
    }

    addComment(comment: Comment): void {
        this.commentList.push(comment);
    }
}

class User {
    public userId: number;
    public userPosts: Post[];
    public followingList: User[];

    constructor(userId: number) {
        this.userId = userId;
        this.userPosts = [];
        this.followingList = [];
    }

    createPost(postText: string): Post {
        const post = new Post(Date.now(), this.userId, postText);
        this.userPosts.push(post);
        return post;
    }

    comment(post: Post, commentText: string): void {
        const comment = new Comment(Date.now(), this.userId, commentText);
        post.addComment(comment);
    }

    follow(user: User): void {
        if (!this.followingList.includes(user)) {
            this.followingList.push(user);
        }
    }

    likePost(post: Post): void {
        post.addLike(this.userId);
    }

    viewFeed(): void {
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
