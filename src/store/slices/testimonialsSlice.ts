
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TestimonialState {
  testimonials: any[]; // Replace `string[]` with the appropriate type for your testimonials if it's not just strings
}

const initialState: TestimonialState = {
  testimonials: [],
};

const testimonialSlice = createSlice({
  name: 'testimonial',
  initialState,
  reducers: {
    setTestimonial: (state, action: PayloadAction<any[]>) => {
      state.testimonials = action.payload;
    },
    clearTestimonial: (state) => {
      state.testimonials = [];
    },
  },
});

export const { clearTestimonial, setTestimonial } = testimonialSlice.actions;
export default testimonialSlice.reducer;
