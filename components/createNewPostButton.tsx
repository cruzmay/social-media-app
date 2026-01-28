'use client';

import { AddNewPostContext, useNewPost } from "@/context/addNewPostContext";
import { useContext } from "react";

export default function CreateNewPostButton() {

    const { isOpen, setIsOpen } = useNewPost();

    return (
        <button onClick={() => setIsOpen(!isOpen)} 
        className="px-4 w-full sm:w-auto text-sm py-2 bg-blue-600 text-white rounded-md font-medium cursor-pointer transition-colors hover:bg-blue-500" >
        Add Post</button>
    );
}