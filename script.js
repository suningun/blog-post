let posts = [
    {
        id: 1,
        title: "Welcome to My Blog",
        content: "This is my first blog post. I'm excited to share my thoughts and experiences with you all!"
    },
    {
        id: 2,
        title: "Learning JavaScript",
        content: "JavaScript is a powerful programming language that enables interactive web development. Today I learned about event listeners and DOM manipulation."
    },
    {
        id: 3,
        title: "Web Development Tips",
        content: "Always write clean and maintainable code. Use meaningful variable names and comment your code when necessary."
    }
];

const createPostCard = (post) => {
    const container = document.getElementById("posts-container");

    //Create Card Container
    const card = document.createElement("div");
    card.className = "post-card";

    //create Card Header
    const header = document.createElement("div")
    header.className = "post-header";
    
    const title = document.createElement("h3")
    title.textContent = post.title;

    const editTitleBtn = document.createElement("button")
    editTitleBtn.textContent = "Edit Title";
    editTitleBtn.addEventListener("click", () => editTitle(title, post));

    header.appendChild(title);
    header.appendChild(editTitleBtn)

    //Create Content Paragraph
    const content = document.createElement("p")
    content.className = "post-content"
    content.textContent = post.content;

    //Create Actions Footer
    const actions = document.createElement("div")
    actions.className = "post-actions";
    
    const editContentBtn = document.createElement("button")
    editContentBtn.textContent = "Edit Content"
    editContentBtn.addEventListener("click", () => editContent(content, post))

    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete Post"
    deleteBtn.addEventListener("click", () => deletePost(card, post))

    actions.appendChild(editContentBtn)
    actions.appendChild(deleteBtn)

    //   // Append everything together

    card.appendChild(header);
    card.appendChild(content);
    card.appendChild(actions);

    container.appendChild(card);
}


const addPost = () => {
    const title = prompt("Enter post title: ")
    const content = prompt("Enter post content: ")

    if (title && content) {
        const newPost = {
            id: Date.now(),
            title,
            content,
        };
        posts.push(newPost)
        createPostCard(newPost)
    }
}


const editTitle = (titleElement, post) => {
    const newTitle = prompt("Enter the updated title: ", post.title)
    if (newTitle) {
        post.title = newTitle;
        titleElement.textContent = newTitle;
    }
}

const editContent = (contentElement, post) => {
    const newContent = prompt("Enter the updated content: ", post.content)
    if (newContent) {
        post.content = newContent;
        contentElement.textContent = newContent;
    }
}


const deletePost = (cardElement, post) => {
    const toDelete = confirm(`Are you sure you want to delete "${post.title}"?`)

    if (toDelete) {
        cardElement.remove();
        posts = posts.filter((p) => p.id !== post.id) //keep local array in sync
    }
}


// Event Listeners & Initial Load
document.getElementById("add-post-btn").addEventListener("click", addPost);
posts.forEach((post) => createPostCard(post));