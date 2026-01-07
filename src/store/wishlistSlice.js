
import { createSlice } from '@reduxjs/toolkit';

const loadWishlist = () => {
    try {
        const serialisedState = localStorage.getItem('wishlist');
        if (serialisedState === null) return [];
        return JSON.parse(serialisedState);
    } catch (e) {
        return [];
    }
};

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {
        items: loadWishlist(),
    },
    reducers: {
        toggleWishlist: (state, action) => {
            const product = action.payload;
            const index = state.items.findIndex(item => item.id === product.id);

            if (index >= 0) {
                state.items.splice(index, 1);
            } else {
                state.items.push(product);
            }
            localStorage.setItem('wishlist', JSON.stringify(state.items));
        },
    },
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
