# Loaded by every run with BUILD_PROFILE set, after the stage's file (docs/template/build-profiles.md): the
# placeholder values every check builds with, so a check never calls a real service. Fake values only.
# Every address variable that .env, a stage's file or .env.dev-server sets needs one here; pnpm test fails until it has one.

# A .test host never resolves (RFC 2606). E2E tests answer every request to it in the browser.
APP_REACT_API_URL="https://api.example.test"
