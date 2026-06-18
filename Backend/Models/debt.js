import mongoose from "mongoose";

const debtSchema = new mongoose.Schema(
    {
        account: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Account",
            required: true,
        },
        amount: {
            type: String,
            required: true,
        },
        date:{
            type: Date,
            default: Date.now,
        },
        notes: {
            type: String,
            default: "",
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        type: {
            type: String,
            enum: ["Debts" , "Credits"],
            required: true,
        }
    }
)



export const Debt = mongoose.model("Debt", debtSchema);