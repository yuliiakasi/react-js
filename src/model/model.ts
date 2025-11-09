export interface IPost {
    id:number;
    title: string;
    body: string;
    tags: string[];
    views: number;
    userId: number;
    reactions: IReactions;

}

export interface IReactions {
    likes: number;
    dislikes: number;
}
