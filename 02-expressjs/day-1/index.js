import express from "express";

const app = express();
const PORT = 3009;

// in-memory data
let users = [
  {
    id: 1,
    name: "abdi_mohamed",
    displayName: "Abdi Mohamed"
  },
  {
    id: 2,
    name: "sara_hassan",
    displayName: "Sara Hassan"
  },
  {
    id: 3,
    name: "dawit_bekele",
    displayName: "Dawit Bekele"
  },
  {
    id: 4,
    name: "fatima_ali",
    displayName: "Fatima Ali"
  },
  {
    id: 5,
    name: "yonas_tadesse",
    displayName: "Yonas Tadesse"
  }
];


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.send("Hello World from Express!");
});


// Fetch all the users data from the server
app.get("/users", (req, res) => {
    res.send(users);
});


// Fetch a single user by ID (Route Parameters):
app.get("/users/:id", (req, res) => {
    const user = users.find(user => user.id === Number(req.params.id));
    if(!user) res.status(404).send("User not found");
    res.status(200).send(user);
});


// Fetch users with filters (Query Parameters):
app.get("/search", (req, res) => {
    console.log(req.query)
    console.log(`Search name: ${req.query.name}`)
    const { name } = req.query;
    const filteredUsers = users.filter(u => u.name.includes(name || ""))
    res.send(filteredUsers);
});


// Add new user data to the server
app.post("/users", (req, res) => {
    const { name, displayName } = req.body;
    const newUser = { id: users.length + 1, name, displayName };
    users.push(newUser);
    res.status(201).json({ message: "User created", data: newUser});
});




// Replace an entire resource.

app.put("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, displayName } = req.body;
    const userIndex = users.findIndex(u => u.id === id);
    if(userIndex === -1) res.status(404).json({ message: "User not found "});

    users[userIndex] = { id, name, displayName };
    res.status(200).json({ message: "User updated", data: users[userIndex] });
})





// Update part of a resource.

app.patch("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);
    if(!user) res.status(404).json({ message: "User not found "});
    
    const { name, displayName } = req.body;
    // partial update
    if(name) user.name = name;
    if(displayName) user.displayName = displayName;
    res.status(200).json({ message: "User updated", data: user });
})



// Asignment: Implement DELETE Request
// DELETE Request ( it is for deleting data on server)
// filter , find and spread operator , middleware

app.delete("/users/:userId", (req, res) => {
    const { userId } = req.params;
    console.log("User Id: " + userId)
    const userIndex = users.findIndex(u => u.id === Number(userId))
    if (userIndex === -1) return res.status(404).send('User not found');

    // users.splice(1, userIndex); // this removes 1 upto userIndex
    const deletedUser = users.splice(userIndex, 1); // this removes userIndex upto 1
    res.status(200).json({ message: "User deleted", data: deletedUser})
})


app.listen(PORT, () => {
    console.log(`Server app listening at http://localhost:${PORT}`);
});