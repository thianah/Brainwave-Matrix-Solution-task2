// dashboard form submission

function Dashboard() {
document.querySelector('.button').addEventListener('click', function(event) {
    alert('post created succesfully');
});
}
// Function to handle form submission
function submission() {
    alert("Post created successfully!");
}

// menu toggle function
function toggleMenu(){
    const nav = document.querySelector('.nav');
    nav.classList.toggle('active');

}
