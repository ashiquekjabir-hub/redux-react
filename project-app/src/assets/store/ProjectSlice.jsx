import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  submissions: [],
  status: 'idle', // 'idle' | 'submitting' | 'submitted'
  error: null,
};

const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    startSubmission(state) {
      state.status = 'submitting';
      state.error = null;
    },
    submitProject: {
      reducer(state, action) {
        state.submissions.unshift(action.payload);
        state.status = 'submitted';
        state.error = null;
      },
      prepare({ studentName, subject, title, repoUrl, summary }) {
        return {
          payload: {
            id: nanoid(),
            studentName: studentName.trim(),
            subject: subject.trim(),
            title: title.trim(),
            repoUrl: repoUrl.trim(),
            summary: summary.trim(),
            submittedAt: new Date().toLocaleString(),
          },
        };
      },
    },
    setSubmissionError(state, action) {
      state.status = 'idle';
      state.error = action.payload;
    },
    deleteProject(state, action) {
      state.submissions = state.submissions.filter(
        (item) => item.id !== action.payload
      );
    },
    resetStatus(state) {
      state.status = 'idle';
      state.error = null;
    },
  },
});

export const {
  startSubmission,
  submitProject,
  setSubmissionError,
  deleteProject,
  resetStatus,
} = projectSlice.actions;

export default projectSlice.reducer;