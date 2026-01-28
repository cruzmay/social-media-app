export const getImage = async (intents = 0): Promise<string> => {
    const maxIntents = 3;
    const randomImage = Math.floor(Math.random() * (30 - 11 + 1)) + 10;
    const imageUrl = `https://images.pexels.com/photos/100000${randomImage}/pexels-photo-100000${randomImage}.jpeg`;
    try {
        const response = await fetch(imageUrl, { method: 'HEAD' });
        if (response.ok) {
            return imageUrl;
        }
    } catch (error) {
        console.error(`Error fetching image: ${error}`);
    }
    
    if (intents >= maxIntents) {
        return 'https://images.pexels.com/photos/10000000/pexels-photo-10000000.jpeg';
    }
    
    return getImage(intents + 1);
};