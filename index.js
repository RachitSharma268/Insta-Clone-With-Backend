let express = require("express");
let app = express();
let port = 8080;
let path = require("path");
const { v4: uuidv4 } = require('uuid');
var methodOverride = require('method-override');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

let insta_post = [
    {
        id: uuidv4(),
        username: "Rachit Sharma",
        caption: "Felling good",
        image: "/assets/rachit.jpg"
    },
    {
        id: uuidv4(),
        username: "Kirti Sharma",
        caption: "Loves Nature ",
        image: "/assets/kirti.jpg"
    },
    {
        id: uuidv4(),
        username: "Angel Priya",
        caption: "Cooking Recipes",
        image: "/assets/seema.jpg"
    }

];

// Home Request
app.get("/",(req,res)=>{
    res.send("Server Working Well");
});

//All posts request
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{insta_post});
});

// New Posts
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

//New Post form
app.post("/posts",(req,res)=>{
    let {username,caption} = req.body;
    let id = uuidv4();
    insta_post.push ({id,username,caption});
    res.redirect("/posts");
});

// Detail Request
app.get("/posts/:id",(req,res)=>{
    let { id } = req.params;
    let insta_posts = insta_post.find((p) =>id === p.id);
    res.render("detail.ejs",{insta_posts});
});

// Edit Request 
app.get("/posts/:id/edit",(req,res)=>{
    let { id } = req.params;
    let insta_posts = insta_post.find((p) =>id === p.id);
    res.render("edit.ejs",{insta_posts});
});

// Edit Form
app.patch("/posts/:id",(req,res)=>{ 
    let { id } = req.params;
    let newcaption = req.body.caption
    let insta_posts = insta_post.find((p) =>id === p.id);
    insta_posts.caption = newcaption;
    res.redirect("/posts");
});
// delete the post.
app.delete("/posts/:id",(req,res)=>{
    let {id} = req.params;
    insta_post = insta_post.filter((p)=> id !== p.id)
    res.redirect("/posts");
});

app.listen(port,()=>{
    console.log(`listening on port ${port}`);
});