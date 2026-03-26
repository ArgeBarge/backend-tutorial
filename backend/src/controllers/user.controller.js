import { User } from "../models/user.model.js";

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body

        // basic validation

        if(!username || !email || !password) {
            return res.status(400).json({message: "All fields are required"})
        }

        // check if user already exists

        const exists = await User.findOne({ email: email.toLowerCase() })

        if (exists) {
            return res.status(400).json({ message: "user already exists "})
        }

        // create a user

        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false
        })

        res.status(201).json({
            message: "user registered",
            user: { id: user._id, email: user.email, username: username}
        })

    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message})
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if(!user) 
        { 
            return res.status(400).json({
                message: "User not found"
            }) 
        }

        // compare passwords

        const isMatch = await user.comparePassword(password);

        if(!isMatch)
        {
            return res.status(400).json({
                message: "Invalid credentials!"
            })
        }

        res.status(200).json({
            message: "User logged in",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        })


    } catch (error) {
        res.status(500).json({
            message: "internal server error",
            error: error.message,
        })
    }
}

const logoutUser = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne(
            {
                email: email
            }
        )

        if(!user)
        {
            return res.status(404).json({
                message: "User not found!"
            })
        }

        res.status(200).json({
            message: "logout successful"
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

export {
    loginUser,
    registerUser,
    logoutUser
}