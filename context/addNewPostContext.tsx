'use client';

import { type Context, createContext, useContext, useState } from 'react';

export interface AddNewPostContextType {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export const AddNewPostContext = createContext<AddNewPostContextType>({
    isOpen: false,
    setIsOpen: () => {},
});

export const CreatePostProvider = ({ children }: { children: React.ReactNode }) => {

    const [isOpen, setIsOpen] = useState(false);


  return <AddNewPostContext.Provider value={{isOpen, setIsOpen}}>{children}</AddNewPostContext.Provider>;
};


export const useNewPost = () => {
    const context = useContext<AddNewPostContextType | null>(AddNewPostContext as Context<AddNewPostContextType | null>);
    if (!context) {
        throw new Error('useNewPost must be used within a CreatePostProvider');
    }
    return context;
};