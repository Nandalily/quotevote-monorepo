import { createSlice } from '@reduxjs/toolkit'

const anonymousVoteSlice = createSlice({
  name: 'anonymousVote',
  initialState: {
    showAnonymousVotes: true,
  },
  reducers: {
    toggleAnonymousVotes: (state) => {
      state.showAnonymousVotes = !state.showAnonymousVotes
    },
  },
})

export const { toggleAnonymousVotes } = anonymousVoteSlice.actions
export default anonymousVoteSlice.reducer