import express from "express";
import pClient from "db/client";
import type { Request, Response } from "express";

const app = express();
app.use(express.json());

app.get("/users", async (req: Request, res: Response) => {
    try{
        const users = await pClient.user.findMany();
        res.json(users);
    }catch(err){
        res.status(500).json({ error: "Failed to fetch users" });
    }
});


app.post("/user", async (req, res) => {
  const { username, password } = req.body;
  console.log(typeof password);
  if (!username || !password) {
    res.status(400).json({ error: "Username and password are required" });
    return
  }
  try{
    await pClient.user.create({
        data: {
        username,
        password
        }
    });
    res.status(201).json({ message: "User created successfully" });
  }catch(err){
    res.status(500).json({ error: "Failed to create user" + err });
  }
});

app.listen(8080, () => {
    console.log("Server is running on port 8080");
});