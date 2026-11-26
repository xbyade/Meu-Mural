
module.exports = {
    posts: [
        {
            id: "1029cd",
            title: "Meu Mural",
            descript: "Primeiro Mural em Node-Express"
        }
],

    getAll() {
        return this.posts
    },

    newPost(title, descript) {
        this.posts.push({title,
                         descript,
                         id:gerarId()})

    }
};

function gerarId(){
    return Math.random().toString(36).substring(2, 9);
}

