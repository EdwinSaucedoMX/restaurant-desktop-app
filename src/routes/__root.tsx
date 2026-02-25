import * as React from 'react'
import { Link, Outlet, createRootRoute, useLocation, useMatches } from '@tanstack/react-router'
import { NotFound } from '@/components/layout/404'
import { Button } from '@/components/ui/button'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { formDevtoolsPlugin } from '@tanstack/react-form-devtools'

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: () => <NotFound />,
})

function RootComponent() {
    const showNavbar = useMatches({
    select: (matches) =>
      !matches.some((m) => (m.staticData)?.showNavbar === false),
  })
    // Get current location
    const currentLocation = useLocation().pathname
  return (
    <React.Fragment>
        {showNavbar ? (
        <>
            <div>Hello "__root"! You are at: {currentLocation}</div>
            <Link to="/login" className="[&.active]:font-bold">
                <Button variant="outline">Go to Login</Button>
            </Link>
            <Outlet />
        </>)
        : (<Outlet />)
        }
        <TanStackRouterDevtools />
        <TanStackDevtools plugins={[formDevtoolsPlugin()]} />
    </React.Fragment>
  )
}
