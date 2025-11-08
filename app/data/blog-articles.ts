export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  authorImage: string;
  image: string;
  categories: string[];
  readTime: string;
  featured: boolean;
  content: string;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "improve-design-skills",
    title: "Improve your design skills: Develop an 'eye' for design",
    description: "Tools and trends change, but good design is timeless. Learn how to quickly develop an 'eye' for design.",
    date: "2024-01-30",
    author: "Jane Doe",
    authorImage: "https://api.dicebear.com/7.x/lorelei/svg?flip=false",
    image: "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?q=80&w=2155&auto=format&fit=crop",
    categories: ["Design", "Research", "Presentation"],
    readTime: "5 mins",
    featured: true,
    content: `
# Improve your design skills: Develop an "eye" for design

Tools and trends change, but good design is timeless. Learn how to quickly develop an "eye" for design.

## Understanding Design Principles

Good design isn't about following trends—it's about understanding fundamental principles that have stood the test of time. Whether you're designing a website, an app, or a poster, these principles remain constant.

## Key Principles to Master

### 1. Balance and Alignment
Balance creates visual stability. Learn to distribute elements evenly across your design space.

### 2. Contrast and Hierarchy
Use contrast to guide the viewer's eye and establish clear information hierarchy.

### 3. White Space
Don't be afraid of empty space. It gives your design room to breathe and improves readability.

## Practice Makes Perfect

The best way to develop your design eye is through consistent practice and observation. Study designs you admire, analyze what makes them work, and apply those lessons to your own work.

## Conclusion

Developing an eye for design takes time, but with deliberate practice and attention to fundamental principles, you'll start seeing improvements in your work quickly.
    `,
  },
  {
    slug: "ux-review-presentations",
    title: "UX review presentations",
    description: "How do you create compelling presentations that wow your colleagues and impress your managers?",
    date: "2024-01-30",
    author: "John Doe",
    authorImage: "https://api.dicebear.com/7.x/lorelei/svg?flip=false",
    image: "https://images.unsplash.com/photo-1524169220946-12efd782aab4?q=80&w=2070&auto=format&fit=crop",
    categories: ["Design", "Presentation"],
    readTime: "5 mins",
    featured: false,
    content: `
# UX review presentations

How do you create compelling presentations that wow your colleagues and impress your managers?

## The Art of Presenting UX Research

Presenting UX research findings is both an art and a science. You need to balance data with storytelling, insights with actionable recommendations.

## Structure Your Presentation

### 1. Start with Context
Set the stage by explaining the problem you were trying to solve and why it matters.

### 2. Show Your Process
Walk through your research methodology to build credibility.

### 3. Present Key Findings
Focus on the most impactful insights. Don't overwhelm with data.

### 4. Provide Recommendations
Always end with clear, actionable next steps.

## Visual Design Matters

Your slides should support your narrative, not distract from it. Use visuals strategically to reinforce key points.

## Practice and Iterate

Rehearse your presentation multiple times. Get feedback from colleagues and refine your delivery.

## Conclusion

Great UX presentations combine solid research, clear communication, and compelling storytelling. Master these elements and you'll create presentations that drive real change.
    `,
  },
  {
    slug: "design-systems-guide",
    title: "Building scalable design systems",
    description: "A comprehensive guide to creating and maintaining design systems that scale with your organization.",
    date: "2024-02-15",
    author: "Sarah Johnson",
    authorImage: "https://api.dicebear.com/7.x/lorelei/svg?seed=sarah",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=2070&auto=format&fit=crop",
    categories: ["Design", "Development"],
    readTime: "8 mins",
    featured: false,
    content: `
# Building scalable design systems

A comprehensive guide to creating and maintaining design systems that scale with your organization.

## What is a Design System?

A design system is more than just a component library—it's a collection of reusable components, guided by clear standards, that can be assembled to build any number of applications.

## Core Components

### 1. Design Tokens
Define your foundational design decisions: colors, typography, spacing, and more.

### 2. Component Library
Build reusable UI components that implement your design tokens.

### 3. Documentation
Clear documentation is crucial for adoption and consistency.

### 4. Governance
Establish processes for maintaining and evolving your system.

## Getting Started

Start small. Pick a few key components and iterate. Don't try to build everything at once.

## Conclusion

A well-designed system saves time, ensures consistency, and enables teams to move faster while maintaining quality.
    `,
  },
];
