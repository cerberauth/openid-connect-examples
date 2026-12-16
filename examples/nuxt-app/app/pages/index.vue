<script setup lang="ts">
const { loggedIn } = useUserSession()
</script>

<template>
  <div class="bg-surface min-h-screen">
    <main role="main"
      class="flex flex-col items-center justify-center h-5/6 space-y-8 text-center px-4 py-16 lg:pt-32 md:pt-16 sm:pt-8">
      <h1 class="mt-4 text-headline-lg sm:text-display-lg font-bold tracking-display text-fg xl:max-w-[43.5rem]">
        Nuxt Application Example using OpenID Connect
      </h1>
      <div class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm max-w-lg">
        <div class="px-6 flex flex-col items-center space-y-8 text-center">
          <p class="text-lg text-on-surface-variant">
            This example demonstrates how to authenticate users in a Nuxt Application using OpenID Connect Protocol.
          </p>
          <a
            v-if="loggedIn"
            data-testid="logout-button"
            class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] h-10 px-4 py-2 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
            href="/auth/logout"
          >
            Logout
          </a>
          <a
            v-else
            data-testid="login-button"
            class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] h-10 px-4 py-2 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
            href="/auth/oidc"
          >
            Login with StubIdP
          </a>
        </div>
      </div>
      <p class="mt-4 max-w-lg text-on-surface-variant">
        If you want to checkout out how to implement OpenID Connect in your Nuxt Application, take a look at the <a
          class="text-primary"
          href="https://github.com/cerberauth/openid-connect-examples/tree/main/examples/nuxt-app"
        >source code</a>.
      </p>
    </main>

    <footer class="text-center py-4">
      <p class="text-sm text-on-surface-variant">
        Proudly part of <a class="text-primary" href="https://www.cerberauth.com">CerberAuth</a> community.
      </p>
    </footer>
  </div>
</template>
