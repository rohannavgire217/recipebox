import { useContext } from 'react'
import PlannerContext from './plannerContext.js'

function usePlanner() {
  const context = useContext(PlannerContext)
  if (!context) {
    throw new Error('usePlanner must be used within a PlannerProvider.')
  }

  return context
}

export default usePlanner
