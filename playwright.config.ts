import { defineConfig, devices } from '@playwright/test';
import { type OpcoesDoTeste } from './fixtures';
import { ARQUIVO_DA_SESSAO } from './dados/gerente';

const LINUX_DO_CI = !!process.env.CI && process.platform === 'linux';

// O endereço do lab. O BASE_URL troca ele sem mexer no código, como a versão corrigida que o FlowDesk libera.
// No GitHub, uma variável que não foi criada chega como texto vazio, e não undefined: por isso o ||, e não o ??
const ENDERECO_DO_LAB = process.env.BASE_URL || 'https://tsvini.github.io/flowdesk/lab/?versao=refatoracao&corrigido=arredonda,sem-conexao';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig<OpcoesDoTeste>({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* No CI, teste que só passou na segunda tentativa também conta como falha: o retry diminui o estrago, não conserta a causa */
  failOnFlakyTests: !!process.env.CI,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: ENDERECO_DO_LAB,
    testIdAttribute: 'data-test',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      // os testes que não abrem navegador: a API, as regras e o caderno do FlowBot
      name: 'sem-navegador',
      testMatch: 'sem-navegador/**',
    },
    {
      name: 'tela',
      testIgnore: ['sem-navegador/**', 'gerente/**', 'foto.spec.ts'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // entra como gerente uma vez e guarda a sessão pros testes da pasta gerente
      name: 'login',
      testMatch: 'login.setup.ts',
    },
    {
      name: 'gerente',
      testMatch: 'gerente/**',
      dependencies: ['login'],
      use: { ...devices['Desktop Chrome'], storageState: ARQUIVO_DA_SESSAO },
    },
    // as fotos valem no Linux da imagem oficial do Playwright, a mesma do GitHub Actions.
    // No seu PC (Windows ou Mac) a fonte é desenhada diferente, então esse projeto nem aparece
    ...(LINUX_DO_CI
      ? [
          {
            name: 'fotos',
            testMatch: 'foto.spec.ts',
            use: { ...devices['Desktop Chrome'] },
          },
        ]
      : []),
    {
      name: 'dia-gravado',
      testMatch: ['oito-filiais.spec.ts', 'mapa.spec.ts', 'tela-api.spec.ts'],
      use: { ...devices['Desktop Chrome'], diaGravado: true },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
