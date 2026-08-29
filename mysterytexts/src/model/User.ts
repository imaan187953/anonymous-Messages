import mongoose from "mongoose";

export interface Message extends Document{
        content: string;
        createdAt: Date
}