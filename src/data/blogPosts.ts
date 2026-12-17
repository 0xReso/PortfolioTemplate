import exampleArticle from '@/content/blog/this-is-an-example-blog-post-title.md?raw';

export interface BlogPost {
    id: number;
    title: string;
    slug: string;
    picture: string;
    pictureAlt: string;
    description: string;
    content: string;
    author: string;
    publishedAt: string;
    readingTime: number;
}

export const blogPosts: BlogPost[] = [
    {
        id: 1,
        title: "Centralized blog post title for testing",
        slug: "this-is-an-example-blog-post-title",
        picture: '/images/blog/AIBrain.jpeg',
        pictureAlt: 'Picture of an AI Brain',
        content: exampleArticle,
        description: "This is just a test for a blog article page. The content here is placeholder text to demonstrate the layout and styling of a blog article within the application. You can replace this with actual content as needed.",
        author: "Jared Gilbert",
        publishedAt: "2026-12-16",
        readingTime: 5
    }
];