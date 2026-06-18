import mongoose, { mongo } from "mongoose";
import { Category } from "./transactions";
import { Account } from "./account";
import { User } from "./user";
const scheduledTransactionsSchema = new mongoose.Schema(
    {
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },
        account : {
            type : mongoose.Schema.Types.ObjectId,
            ref: "Account",
            required : true,
        },
        user : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            required : true,
        },
        notes : {
            type : String,
            default : ""
        },
        type : {
            type : String,
            enum : ["expense" , "income" , "transfer"],
        },
        date : {
            type : Date,
            required : true
        }
    }
)

export const ScheduledTransactions = mongoose.model("ScheduledTransactions" , scheduledTransactionsSchema);