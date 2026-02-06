import user from "../Model/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export const register = async (req,res)=>{
    const {name,email,password} = req.body;
    try{
        const existingUser = await user.findOne({email});

        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }

        const hashedpassword = await bcrypt.hash(password,10);

        const newUser = new user({
            name,
            email,
            password:hashedpassword,
        });
        console.log(newUser);
        await newUser.save();
        res.status(201).json({message:"User registered successfully"});
    }catch(error){
        res.status(500).json({message:"Error registering user",error:error.message})
    }
}

export const login = async (req,res)=>{

    const {email,password} = req.body;
    try{
       const userExist = await user.findOne({email});

        if(!userExist){
            return res.status(400).json({message:"User does not exist"});
        }

        const isPasswordValid = await bcrypt.compare(password,userExist.password);

        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid password"});
        }

        const token = jwt.sign({id:userExist.id},process.env.JWT_SECRET,{expiresIn:"1d"});
        res.status(200).json({message:"Login successful",token});

            return res.status(200).json({
              message: 'Login successful',
              token,
              user: {
                id: user._id,
                name: user.name,
                email: user.email,
              }
            });

    }catch(error){
        res.status(500).json({message:"Error logging in",error:error.message})
    }
}