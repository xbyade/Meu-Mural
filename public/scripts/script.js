function updatePosts() {
    fetch("http://localhost:3000/api/all")
        .then(res => {
            return res.json();
        })
        .then(data => {
            let postElements = "";

            data.forEach(post => {
                let postElement = `
        <div class="panel panel-default">

            <div class="panel-heading">
                <h3 class="panel-title">${post.title}</h3>
            </div>

            <div class="panel-body">
                ${post.descript}
            </div>
        </div>
`;

                postElements += postElement;

            });

            document.getElementById("posts").innerHTML = postElements;
        })
}

updatePosts();

function newPost() {
    let title = document.querySelector("#txt").value;
    let descript = document.querySelector("#desc").value;

    let post = {
        title,
        descript
    }

    fetch("http://localhost:3000/api/new", {
        method: "POST", headers: new Headers({ "content-type": "application/json" }), body: JSON.stringify(post)
    }).then(res => {
        console.log(res);

    }).then(() => {
        updatePosts();

        document.getElementById("txt").value = "";
        document.getElementById("desc").value = "";
        document.getElementById("txt").focus();
    })

}
