import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import {
  RouterProvider,
  createRouter,
  createHashHistory,
} from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

const router = createRouter({ 
  routeTree,
  history: createHashHistory(),
 })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
  
  // Enforce that all routes can optionally have staticData with any shape
  // any type can be substituted for the value of staticData, but it must be an object if provided
  // If you want to enforce a specific shape for staticData, you can replace 'any' with a more specific type
  interface StaticDataRouteOption {
      [key: string]: any
  }
}

const rootElement = document.getElementById('app')!
if (!rootElement?.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  )
}