let allPosts = [];
let filteredPosts = [];

const loandingElements = document.getElementById('loading');
const postsContainer = document.getElementById('postsContainer');
const searchInput = document.getElementById('searchInput');
const noResultsElement = document.getElementById('noResults');
const totalPostsElement = document.getElementById('totalPosts');
const visiblePostsElement = document.getElementById('visiblePosts');

async function fetchPosts() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }

        const posts = await response.json();
        return posts;
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}

function createPostElement(post) {
    return `
    <div class="post-item">
        <h2 class="post-title">${post.title}</h2>
        <p class="post-body">${post.body}</p>
    </div>
    `;
}

function renderPosts(posts) {
    if (posts.length === 0) {
        noResultsElement.style.display = 'block';
        postsContainer.innerHTML = '';
    } else {
        noResultsElement.style.display = 'none';
        postsContainer.style.display = 'grid';
        postsContainer.innerHTML = posts.map(createPostElement).join('');
    }

    visiblePostsElement.textContent = posts.length;
}

function filterPosts(searchTerm) {
    if (!searchTerm.trim()) {
        filteredPosts = allPosts;
    } else {
        const term = searchTerm.toLowerCase().trim();
        filteredPosts = allPosts.filter(post =>
            post.title.toLowerCase().includes(term) ||
            post.body.toLowerCase().includes(term)
        );
    }

    renderPosts(filteredPosts);
}

searchInput.addEventListener('input', (event) => {
    filterPosts(event.target.value);
});

async function init() {
    loandingElements.style.display = 'block';
    postsContainer.style.display = 'none';

    allPosts = await fetchPosts();

    if (allPosts.length > 0) {
        filteredPosts = allPosts;
        loandingElements.style.display = 'none';
        renderPosts(filteredPosts);

        totalPostsElement.textContent = allPosts.length;
    }

}

document.addEventListener('DOMContentLoaded', init);