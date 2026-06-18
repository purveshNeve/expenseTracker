import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        type: {
            type: String,
            enum: ["wallet", "bank", "credit", "cash"],
            default: "wallet",
        },
        balance: {
            type: Number,
            default: 0,
        },
        currency: {
            type: String,
            default: "USD",
        },
        isDefault: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

export const Account = mongoose.model("Account", accountSchema);