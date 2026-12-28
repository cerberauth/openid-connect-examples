import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html', { open: 'never' }]],
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'angular-spa',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4001',
      },
    },
    {
      name: 'react-spa',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4002',
      },
    },
    {
      name: 'vue-spa',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4003',
      },
    },
    {
      name: 'nextjs-app',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4004',
      },
    },
    {
      name: 'hono-app',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4005',
      },
    },
    {
      name: 'tanstack-start-app',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4006',
      },
    },
    {
      name: 'nuxt-app',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4007',
      },
    },

    {
      name: 'astro-app',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4008',
      },
    },

    {
      name: 'astro-with-middleware',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4009',
      },
    },

    {
      name: 'react-spa-baffao',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4010',
      },
    },
  ],
})
