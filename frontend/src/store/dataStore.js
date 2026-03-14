import { create } from 'zustand'

export const useDeveloperStore = create((set) => ({
  developers: [],
  selectedDeveloper: null,
  loading: false,

  setDevelopers: (developers) => set({ developers }),
  setSelectedDeveloper: (developer) => set({ selectedDeveloper: developer }),
  setLoading: (loading) => set({ loading }),

  addDeveloper: (developer) =>
    set((state) => ({
      developers: [...state.developers, developer]
    }))
}))

export const useProjectStore = create((set) => ({
  projects: [],
  selectedProject: null,
  loading: false,

  setProjects: (projects) => set({ projects }),
  setSelectedProject: (project) => set({ selectedProject: project }),
  setLoading: (loading) => set({ loading }),

  addProject: (project) =>
    set((state) => ({
      projects: [...state.projects, project]
    }))
}))

export const useVerificationStore = create((set) => ({
  verifications: [],
  pendingReviews: [],
  loading: false,

  setVerifications: (verifications) => set({ verifications }),
  setPendingReviews: (reviews) => set({ pendingReviews: reviews }),
  setLoading: (loading) => set({ loading }),

  addVerification: (verification) =>
    set((state) => ({
      verifications: [...state.verifications, verification]
    }))
}))
