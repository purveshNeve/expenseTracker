import { User } from "../Models/user.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, "_id username email fullName");

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch users",
            error: error.message,
        });
    }
};
