'use client';
import { createContext, useContext, useState } from "react";

export interface AddNewCommentContextType {
    isCommentFormOpen: boolean;
    setIsCommentFormOpen: (isCommentFormOpen: boolean) => void;
}

const AddNewCommentContext = createContext<AddNewCommentContextType | null>(null);

export const AddNewCommentProvider = ({ children }: { children: React.ReactNode }) => {
    const [isCommentFormOpen, setIsCommentFormOpen] = useState(false);
    return <AddNewCommentContext.Provider value={{isCommentFormOpen, setIsCommentFormOpen}}>{children}</AddNewCommentContext.Provider>;
};

export const useAddNewComment = () => {
    const context = useContext<AddNewCommentContextType | null>(AddNewCommentContext);
    if (!context) {
        throw new Error('useAddNewComment must be used within a AddNewCommentProvider');
    }
    return context;
};