import { Router } from "express";
import type { User } from "../models/user.ts";

const router = Router()



const users: User[] = [];

router.get('/', (req, res, next) => {
    res.status(200).json({users:users})
});

router.post('/users', (req, res, next) => {
     const newUser: User = {
        name: req.body.text,
        age: req.body.text
     };
     users.push(newUser);
    
})


router.put("/user/:userId", (req,res,next) => {
    const uid = req.params.userId;
})


router.delete("/user/:uderId", (req,res,next)=>{

})


export default router;