import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Do not run code between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  // IMPORTANT: DO NOT use supabase.auth.getSession() here!
  // It is insecure and trusts the user's unverified token.
  // ALWAYS use supabase.auth.getUser() instead.

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin')
  const isLoginRoute = request.nextUrl.pathname === '/admin/login'

  if (isAdminRoute) {
    if (!user) {
      if (!isLoginRoute) {
        // no user, redirect to login
        const url = request.nextUrl.clone()
        url.pathname = '/admin/login'
        return NextResponse.redirect(url)
      }
    } else {
      // user is logged in
      let isAuthorized = false

      // 1. Check fallback .env email
      const adminEmail = process.env.ADMIN_EMAIL
      if (adminEmail && user.email === adminEmail) {
        isAuthorized = true
      }

      // 2. Check database admins table
      if (!isAuthorized) {
        try {
          const { data: adminUser } = await supabase
            .from('admins')
            .select('id')
            .eq('email', user.email)
            .single()
          
          if (adminUser) {
            isAuthorized = true
          }
        } catch (error) {
          console.error("Middleware DB Error:", error)
        }
      }

      if (!isAuthorized) {
        // unauthorized user trying to access admin
        return new NextResponse('403 Access Denied - You are not authorized as an admin.', {
          status: 403,
        })
      }

      if (isLoginRoute) {
        // admin is already logged in, redirect away from login page
        const url = request.nextUrl.clone()
        url.pathname = '/admin'
        return NextResponse.redirect(url)
      }
    }
  }

  // IMPORTANT: You *must* return the supabaseResponse object as it is.
  return supabaseResponse
}
